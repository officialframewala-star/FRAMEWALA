const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

const CART_KEY = 'framewala_cart';

const PHOTO_DB = 'framewala_photo_db';
const PHOTO_STORE = 'photos';

function openPhotoDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(PHOTO_DB, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(PHOTO_STORE);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function savePhoto(id, file) {
  const db = await openPhotoDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PHOTO_STORE, 'readwrite');
    tx.objectStore(PHOTO_STORE).put(file, id);
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}

async function getPhoto(id) {
  const db = await openPhotoDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PHOTO_STORE, 'readonly');
    const request = tx.objectStore(PHOTO_STORE).get(id);
    request.onsuccess = () => { db.close(); resolve(request.result || null); };
    request.onerror = () => { db.close(); reject(request.error); };
  });
}

const WISH_KEY = 'framewala_wishlist';

const read = (key) => {
  try { return JSON.parse(localStorage.getItem(key) || '[]'); }
  catch { return []; }
};
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const money = (n) => '₹' + Number(n).toLocaleString('en-IN');

let cart = read(CART_KEY);
let wishlist = read(WISH_KEY);

function toast(message) {
  const t = $('.toast');
  if (!t) return;
  t.textContent = message;
  t.classList.add('show');
  clearTimeout(window.frameToastTimer);
  window.frameToastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

function updateCounts() {
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartBadge = $('[data-cart-count]');
  const wishBadge = $('[data-wishlist-count]');
  if (cartBadge) cartBadge.textContent = cartCount;
  if (wishBadge) wishBadge.textContent = wishlist.length;
}

function productFrom(button) {
  const scope = button.closest('.card, .product');
  const select = scope?.querySelector('[data-size-select]');
  const option = select?.selectedOptions?.[0];
  const size = option?.value || button.dataset.size || 'A4';
  const price = Number(option?.dataset.price || button.dataset.price || 550);
  const input = scope?.querySelector('[data-photo-input]');
  const photo = input?.files?.[0] || null;

  return {
    slug: button.dataset.slug,
    name: button.dataset.name,
    size,
    price,
    photo
  };
}


async function uploadCustomerPhoto(file) {
  const api = 'https://framewalauploadapi.officialframewala.workers.dev/';
  const response = await fetch(api, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{}'
  });

  if (!response.ok) throw new Error('Signature request failed');

  const signed = await response.json();
  if (!signed.cloudName || !signed.apiKey || !signed.signature || !signed.timestamp) {
    throw new Error('Invalid signature response');
  }

  const form = new FormData();
  form.append('file', file);
  form.append('api_key', signed.apiKey);
  form.append('timestamp', String(signed.timestamp));
  form.append('signature', signed.signature);
  form.append('folder', signed.folder);
  form.append('type', signed.type);
  form.append('upload_preset', signed.upload_preset);

  const upload = await fetch(
    'https://api.cloudinary.com/v1_1/' + encodeURIComponent(signed.cloudName) + '/image/upload',
    { method: 'POST', body: form }
  );

  const result = await upload.json();

  if (!upload.ok || !result.public_id) {
    throw new Error(result.error?.message || 'Cloudinary upload failed');
  }

  return {
    publicId: result.public_id,
    cloudName: signed.cloudName,
    version: result.version || null,
    format: result.format || null
  };
}

async function addToCart(product) {
  if (!product.price || !product.slug) return toast('Product price is unavailable.');

  let photoId = null;
  let cloudPhoto = null;

  if (product.photo) {
    try {
      toast('Uploading your photo...');
      cloudPhoto = await uploadCustomerPhoto(product.photo);
      photoId = 'photo-' + Date.now() + '-' + Math.random().toString(36).slice(2);
      await savePhoto(photoId, product.photo);
    } catch (error) {
      console.error(error);
      return toast('Photo upload failed. Please try again.');
    }
  }

  const found = !photoId && cart.find(item =>
    !item.photoId && item.slug === product.slug &&
    (item.size || 'A4') === (product.size || 'A4')
  );

  if (found) found.qty += 1;
  else {
    const { photo, ...item } = product;
    cart.push({ ...item, photoId, cloudPhoto, qty: 1 });
  }

  save(CART_KEY, cart);
  updateCounts();
  renderCart();
  toast('Added to your cart!');
}

function toggleWishlist(product) {
  const found = wishlist.some(item => item.slug === product.slug);
  wishlist = found
    ? wishlist.filter(item => item.slug !== product.slug)
    : [...wishlist, product];
  save(WISH_KEY, wishlist);
  updateCounts();
  renderWishlist();
  toast(found ? 'Removed from wishlist.' : 'Added to wishlist!');
}

async function renderPhotoThumbs() {
  const nodes = $$('[data-photo-thumb]');
  for (const node of nodes) {
    try {
      const photo = await getPhoto(node.dataset.photoThumb);
      if (!photo) { node.textContent = "Photo unavailable"; continue; }
      const img = document.createElement("img");
      img.src = URL.createObjectURL(photo);
      img.alt = "Uploaded customer photo";
      img.className = "cart-photo-preview";
      const name = document.createElement("p");
      name.textContent = photo.name || "Uploaded photo";
      node.replaceChildren(img, name);
    } catch (error) {
      node.textContent = "Photo could not be loaded";
    }
  }
}
function renderCart() {
  const root = $('[data-cart-page]');
  if (!root) return;
  if (!cart.length) {
    root.innerHTML = '<div class="center"><h2>Your cart is empty</h2><p>Choose your favourite metal photo frame.</p><a class="btn" href="/shop/">Continue Shopping</a></div>';
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  root.innerHTML = `
    <div class="cart-items">
      ${cart.map(item => {
        const size = item.size || 'A4';
        const key = item.slug + '|' + size;
        return `
          <article class="review">
            <h3>${escapeHTML(item.name)}</h3>
            <p>Size: <strong>${size}</strong></p>
            ${item.photoId ? `<div data-photo-thumb="${escapeHTML(item.photoId)}">Loading photo...</div>` : ""}
            <p>${money(item.price)} each</p>
            <div class="btns">
              <button class="btn ghost" data-qty="${key}" data-change="-1">−</button>
              <strong>${item.qty}</strong>
              <button class="btn ghost" data-qty="${key}" data-change="1">+</button>
              <button class="btn ghost" data-remove="${key}">Remove</button>
            </div>
            <p>Item total: ${money(item.price * item.qty)}</p>
          </article>`;
      }).join('')}
    </div>
    <div class="review">
      <h2>Order Summary</h2>
      <p>Subtotal: <strong>${money(subtotal)}</strong></p>
      <p>Delivery: ${money(79)}</p>
      <h3>Total: ${money(subtotal + 79)}</h3>
      <a class="btn" href="/checkout/">Proceed to Checkout</a>
    </div>`;
  renderPhotoThumbs();
}
function renderCheckoutSummary() {
  const root = $('[data-checkout-summary]');
  if (!root) return;

  if (!cart.length) {
    root.innerHTML = '<p>Your cart is empty. <a href="/shop/">Continue Shopping</a></p>';
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = 79;

  root.innerHTML = `
    <div class="cart-items">
      ${cart.map(item => `
        <div class="review">
          <strong>${escapeHTML(item.name)}</strong>
          <p>Size: ${escapeHTML(item.size || 'A4')} | Qty: ${item.qty}</p>
          ${item.photoId ? `<div data-photo-thumb="${escapeHTML(item.photoId)}">Loading photo...</div>` : ''}
          <p>${money(item.price * item.qty)}</p>
        </div>
      `).join('')}
    </div>
    <p>Subtotal: <strong>${money(subtotal)}</strong></p>
    <p>Delivery: <strong>${money(delivery)}</strong></p>
    <h3>Total: ${money(subtotal + delivery)}</h3>
  `;
  renderPhotoThumbs();
}
function renderWishlist() {
  const root = $('[data-wishlist-page]');
  if (!root) return;

  if (!wishlist.length) {
    root.innerHTML = '<div class="center"><h2>Your wishlist is empty</h2><p>Save frames you love here.</p><a class="btn" href="/shop/">Explore Shop</a></div>';
    return;
  }

  root.innerHTML = `<div class="grid">${wishlist.map(item => `
    <article class="card">
      <div class="info">
        <h3>${escapeHTML(item.name)}</h3>
        <p class="price">${money(item.price)}</p>
        <div class="btns">
          <button class="btn" data-wish-add="${item.slug}">Add to Cart</button>
          <button class="btn ghost" data-wish-remove="${item.slug}">Remove</button>
        </div>
      </div>
    </article>
  `).join('')}</div>`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[c]);
}

document.addEventListener('click', event => {
  const add = event.target.closest('[data-add-cart]');
  if (add) { add.disabled = true; addToCart(productFrom(add)).finally(() => { add.disabled = false; }); }

  const wish = event.target.closest('[data-wishlist-toggle]');
  if (wish) toggleWishlist(productFrom(wish));

  const qty = event.target.closest('[data-qty]');
  if (qty) {
    const [slug, size] = qty.dataset.qty.split('|');
    const item = cart.find(x => x.slug === slug && (x.size || 'A4') === size);
    if (item) item.qty = Math.max(1, item.qty + Number(qty.dataset.change));
    save(CART_KEY, cart);
    updateCounts();
    renderCart();
  }

  const remove = event.target.closest('[data-remove]');
  if (remove) {
    const [slug, size] = remove.dataset.remove.split('|');
    cart = cart.filter(x => !(x.slug === slug && (x.size || 'A4') === size));
    save(CART_KEY, cart);
    updateCounts();
    renderCart();
  }

  const wishRemove = event.target.closest('[data-wish-remove]');
  if (wishRemove) {
    wishlist = wishlist.filter(x => x.slug !== wishRemove.dataset.wishRemove);
    save(WISH_KEY, wishlist);
    updateCounts();
    renderWishlist();
  }

  const wishAdd = event.target.closest('[data-wish-add]');
  if (wishAdd) {
    const item = wishlist.find(x => x.slug === wishAdd.dataset.wishAdd);
    if (item) addToCart(item);
  }


});


document.addEventListener('change', event => {
  const sizeSelect = event.target.closest('[data-size-select]');
  if (sizeSelect) {
    const scope = sizeSelect.closest('.card, .product');
    const option = sizeSelect.selectedOptions[0];
    const price = Number(option?.dataset.price || 550);
    const label = scope?.querySelector('[data-price-label]');
    if (label) label.textContent = money(price);
    scope?.querySelectorAll('[data-add-cart], [data-wishlist-toggle]').forEach(button => {
      button.dataset.price = String(price);
      button.dataset.size = sizeSelect.value;
    });
    return;
  }

  const input = event.target.closest('[data-photo-input]');
  if (!input) return;

  const file = input.files?.[0];
  if (!file) return;

  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    toast('Please select a JPG, PNG or WEBP image.');
    input.value = '';
    return;
  }

  if (file.size > 10 * 1024 * 1024) {
    toast('Photo must be smaller than 10 MB.');
    input.value = '';
    return;
  }

  const preview = $('[data-photo-preview]');
  const image = preview?.querySelector('img');
  if (!preview || !image) return;

  if (image.dataset.objectUrl) URL.revokeObjectURL(image.dataset.objectUrl);
  const url = URL.createObjectURL(file);
  image.src = url;
  image.dataset.objectUrl = url;
  $('[data-photo-name]').textContent = file.name;
  preview.hidden = false;
});

document.addEventListener('click', event => {
  const remove = event.target.closest('[data-photo-remove]');
  if (!remove) return;

  const input = $('[data-photo-input]');
  const preview = $('[data-photo-preview]');
  const image = preview?.querySelector('img');

  if (image?.dataset.objectUrl) URL.revokeObjectURL(image.dataset.objectUrl);
  if (image) {
    image.removeAttribute('src');
    delete image.dataset.objectUrl;
  }
  if (input) input.value = '';
  if (preview) preview.hidden = true;
  const name = $('[data-photo-name]');
  if (name) name.textContent = '';
  toast('Photo removed.');
});

const menu = $('.menu');
if (menu) {
  const setMenu = open => {
    menu.setAttribute('aria-expanded', String(open));
    $('#nav')?.classList.toggle('open', open);
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') setMenu(false);
  });
}

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  }), { rootMargin: '0px 0px -5% 0px' });
  $$('.reveal').forEach(el => io.observe(el));
} else $$('.reveal').forEach(el => el.classList.add('in'));

$$('.ph img').forEach(img => {
  const done = () => img.parentElement.classList.add('ready');
  if (img.complete) done();
  else {
    img.addEventListener('load', done);
    img.addEventListener('error', done);
  }
});

$$('.thumbs button').forEach(button => button.addEventListener('click', () => {
  const main = $('.main-shot img');
  if (!main) return;
  main.src = button.dataset.src;
  main.alt = button.dataset.alt;
  $$('.thumbs button').forEach(x => x.setAttribute('aria-pressed', String(x === button)));
}));

updateCounts();
renderCart();
renderWishlist();
renderCheckoutSummary();

/* FRAME WALA: CSP-safe 8-photo slideshow */
(() => {
  const slides = document.querySelectorAll('.hero-slideshow .hero-product');
  if (slides.length < 2) return;

  let current = 0;
  slides[0].classList.add('is-active');

  setInterval(() => {
    const next = (current + 1) % slides.length;
    slides[current].classList.remove('is-active');
    slides[current].classList.add('is-prev');
    slides[next].classList.remove('is-prev');
    slides[next].classList.add('is-active');
    current = next;
  }, 3000);
})();
