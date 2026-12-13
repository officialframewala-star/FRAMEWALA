const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

const CART_KEY = 'framewala_cart';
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
  return {
    slug: button.dataset.slug,
    name: button.dataset.name,
    price: Number(button.dataset.price)
  };
}

function addToCart(product) {
  if (!product.price || !product.slug) return toast('This product is available by enquiry only.');
  const found = cart.find(item => item.slug === product.slug);
  if (found) found.qty += 1;
  else cart.push({ ...product, qty: 1 });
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
      ${cart.map(item => `
        <article class="review">
          <h3>${escapeHTML(item.name)}</h3>
          <p>${money(item.price)} each</p>
          <div class="btns">
            <button class="btn ghost" data-qty="${item.slug}" data-change="-1">−</button>
            <strong>${item.qty}</strong>
            <button class="btn ghost" data-qty="${item.slug}" data-change="1">+</button>
            <button class="btn ghost" data-remove="${item.slug}">Remove</button>
          </div>
          <p>Item total: ${money(item.price * item.qty)}</p>
        </article>
      `).join('')}
    </div>
    <div class="review">
      <h2>Order Summary</h2>
      <p>Subtotal: <strong>${money(subtotal)}</strong></p>
      <p>Delivery: ${money(79)}</p>
      <h3>Total: ${money(subtotal + 79)}</h3>
      <button class="btn" data-cart-whatsapp>Order on WhatsApp</button>
    </div>`;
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
  if (add) addToCart(productFrom(add));

  const wish = event.target.closest('[data-wishlist-toggle]');
  if (wish) toggleWishlist(productFrom(wish));

  const qty = event.target.closest('[data-qty]');
  if (qty) {
    const item = cart.find(x => x.slug === qty.dataset.qty);
    if (item) item.qty = Math.max(1, item.qty + Number(qty.dataset.change));
    save(CART_KEY, cart);
    updateCounts();
    renderCart();
  }

  const remove = event.target.closest('[data-remove]');
  if (remove) {
    cart = cart.filter(x => x.slug !== remove.dataset.remove);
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

  const whatsapp = event.target.closest('[data-cart-whatsapp]');
  if (whatsapp) {
    const lines = cart.map(x => `${x.name} x ${x.qty} = ${money(x.price * x.qty)}`);
    const subtotal = cart.reduce((sum, x) => sum + x.price * x.qty, 0);
    const message = `Hello FRAME WALA, I want to order:\n${lines.join('\n')}\nSubtotal: ${money(subtotal)}\nDelivery: ₹79\nTotal: ${money(subtotal + 79)}`;
    window.open('https://wa.me/919653122382?text=' + encodeURIComponent(message), '_blank');
  }
});


document.addEventListener('change', event => {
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
