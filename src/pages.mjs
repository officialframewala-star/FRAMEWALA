import { site, products } from './config.mjs';
import { esc, wa, ext, svg } from './layout.mjs';
const galleryPhotos = ["framewala-01.png","framewala-02.png","framewala-03.png","framewala-04.jpg","framewala-05.png","framewala-06.png","framewala-07.png","framewala-08.png"];
const productPhotos = Object.fromEntries(products.map(p => [p.slug, p.photo]));

const relatedProducts = (p) => {
  const animals = products.filter(x => x.category === 'animal');
  const islamicProducts = products.filter(x => x.category === 'islamic');
  const hinduProducts = products.filter(x => x.category === 'hindu');
  const design02 = products.find(x => x.slug === 'design-02');
  const design03 = products.find(x => x.slug === 'design-03');

  if (p.slug === 'design-04') return animals;
  if (p.category === 'animal') {
    return [...animals.filter(x => x !== p), products.find(x => x.slug === 'design-04')].filter(Boolean);
  }
  if (p.slug === 'design-02') return hinduProducts;
  if (p.category === 'hindu') return [design02].filter(Boolean);
  if (p.slug === 'design-03') {
    return islamicProducts;
  }
  if (p.category === 'islamic') return [design03].filter(Boolean);

  return products.filter(x => x !== p && x.category === 'anime');
};

const price = (p) => p.price == null ? 'Price to be announced' : `₹${p.price.toLocaleString('en-IN')}`;
const enquiry = (p) => wa(`Hello FRAME WALA, I would like to order the ${p.name}.`);

const img = (src, alt, eager) => `<span class="ph"><img src="${src}" alt="${esc(alt)}" width="800" height="800"${eager ? '' : ' loading="lazy"'}></span>`;

const sizeOptions = (p) => p.sizes.map(x => '<option value="' + x.label + '" data-price="' + x.price + '">' + x.label + ' — ₹' + x.price + '</option>').join('');

const card = (p) => {
  const photo = productPhotos[p.slug];
  return `<article class="card reveal">
   <a href="/products/${p.slug}/">${img('/img/products/' + photo, p.name + ' metal photo panel')}</a>
   <button class="wish" data-wishlist-toggle data-slug="${p.slug}" data-name="${esc(p.name)}" data-price="550" aria-label="Add ${p.name} to wishlist">${svg('heart')}</button>
   <div class="info">
    <h3><a href="/products/${p.slug}/">${p.name}</a></h3>
    <p>${p.short}</p>
    <label>Choose Size
     <select data-size-select>${sizeOptions(p)}</select>
    </label>
    <p class="price" data-price-label>₹550</p>
    <div class="btns">
     <button class="btn ghost" data-add-cart data-slug="${p.slug}" data-name="${esc(p.name)}" data-price="550" data-size="A4">Add to Cart</button>
    </div>
    <a class="more" href="/products/${p.slug}/">View Details</a>
   </div>
  </article>`;
};

const head = (title, sub) => `<section class="page-head"><div class="wrap"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div></section>`;
const sec = (title, inner, cls = '') => `<section class="band ${cls}"><div class="wrap"><h2 class="title reveal">${title}</h2>${inner}</div></section>`;

const steps = `<ol class="steps">
<li class="reveal"><h3>Choose a frame</h3><p>Pick A4, A6 or a custom metal frame.</p></li>
<li class="reveal"><h3>Send your photo</h3><p>Share it with us on WhatsApp, with any instructions.</p></li>
<li class="reveal"><h3>Confirm your order</h3><p>We confirm the price, details and delivery with you.</p></li>
<li class="reveal"><h3>Receive your frame</h3><p>Your memory arrives, framed in metal.</p></li>
</ol>`;

const gallery = (n) => {
  return `<div class="grid tiles">${galleryPhotos.slice(0, n).map((photo, i) =>
    `<figure class="reveal">${img('/img/products/' + photo, 'FRAME WALA metal photo panel ' + (i + 1))}</figure>`
  ).join('')}</div>`;
};

const home = `<section class="hero hero-premium">
 <div class="wrap">
  <div class="hero-visual">
   <div class="hero-orbit"></div>
   <div class="hero-slideshow">
<img class="hero-product hero-slide slide-1" src="/img/products/framewala-01.png" alt="FRAME WALA product design 1" width="800" height="800" fetchpriority="high">
<img class="hero-product hero-slide slide-2" src="/img/products/framewala-02.png" alt="FRAME WALA product design 2" width="800" height="800">
<img class="hero-product hero-slide slide-3" src="/img/products/framewala-03.png" alt="FRAME WALA product design 3" width="800" height="800">
<img class="hero-product hero-slide slide-4" src="/img/products/framewala-04.jpg" alt="FRAME WALA product design 4" width="800" height="800">
<img class="hero-product hero-slide slide-5" src="/img/products/framewala-05.png" alt="FRAME WALA product design 5" width="800" height="800">
<img class="hero-product hero-slide slide-6" src="/img/products/framewala-06.png" alt="FRAME WALA product design 6" width="800" height="800">
<img class="hero-product hero-slide slide-7" src="/img/products/framewala-07.png" alt="FRAME WALA product design 7" width="800" height="800">
<img class="hero-product hero-slide slide-8" src="/img/products/framewala-08.png" alt="FRAME WALA product design 8" width="800" height="800">
</div>
   <span class="hero-stamp">YOUR PHOTO · YOUR STORY</span>
  </div>
  <div class="hero-text">
   <p class="hero-kicker">MAKE EVERY MEMORY LAST</p>
   <h1>Customized Metal Photo Frames</h1>
   <p class="tag">${site.tagline}</p>
   <p>Turn your favourite moments into timeless metal memories.</p>
   <div class="btns">
    <a class="btn" href="/shop/">Shop Now</a>
    <a class="btn ghost" href="/gallery/">Explore Collection</a>
   </div>
   <p class="hero-note">PREMIUM METAL · PERSONALIZED FOR YOU</p>
  </div>
 </div>
</section>
${sec('Featured Frames', `<div class="grid">${products.map(card).join('')}</div>`)}
${sec('Best Sellers', '<p class="center reveal">We will show best sellers here once there is real order data. Until then, <a href="/shop/">browse every frame</a>.</p>', 'alt')}
${sec('Why Choose FRAME WALA', `<ul class="why">
<li class="reveal"><h3>Glossy metal photo panels</h3><p>Your photo is printed edge-to-edge on a flat metal panel, without a bulky outer frame.</p></li>
<li class="reveal"><h3>Magnetic wall mounting</h3><p>A separate adhesive-backed magnet is included. Stick the magnet to a suitable wall surface, then attach the metal panel directly to it. No drilling or nails required.</p></li>
<li class="reveal"><h3>Your own photo</h3><p>Each frame is personalized with the picture you send.</p></li>
<li class="reveal"><h3>Made for gifting</h3><p>A personal present for birthdays, weddings and anniversaries.</p></li>
<li class="reveal"><h3>Talk to us directly</h3><p>Reach us by WhatsApp, phone, email or Instagram.</p></li></ul>`)}
${sec('Gallery', gallery(6) + '<p class="center"><a class="btn ghost" href="/gallery/">View Gallery</a></p>', 'alt')}
${sec('How It Works', steps)}
${sec('Customer Reviews', `<div class="grid">${[1, 2, 3].map(() => '<div class="review reveal"><strong>Placeholder</strong><p>A real customer review will appear here.</p></div>').join('')}</div>`, 'alt')}
${sec('Follow Us on Instagram', `<p class="center reveal">See our latest work at ${site.instagramHandle}.</p><p class="center"><a class="btn ghost" href="${site.instagram}" ${ext}>Open Instagram</a></p>`)}
${sec('Newsletter', `<p class="center reveal">To hear about new frames and offers, send us a subscribe request by email.</p><p class="center"><a class="btn" href="mailto:${site.email}?subject=${encodeURIComponent('Subscribe me to FRAME WALA updates')}">Subscribe by Email</a></p>`, 'alt')}`;

const categoryPage = (category, title, subtitle) => head(title, subtitle) + `<section class="wrap pad"><p><a class="more" href="/shop/">← All Categories</a></p><div class="grid">${products.filter(p => p.category === category).map(card).join('')}</div></section>`;

const productPage = (p) => `
<div class="wrap crumbs"><a href="/">Home</a> / <a href="/shop/">Shop</a> / <span>${p.name}</span></div>
<section class="wrap product">
 <div class="shots">
  <div class="main-shot">${img('/img/products/' + productPhotos[p.slug], p.name + ' metal photo panel', true)}</div>
  <div class="thumbs">${galleryPhotos.map((photo, i) => `<button data-src="/img/products/${photo}" data-alt="FRAME WALA metal photo panel ${i + 1}" aria-label="Show product photo ${i + 1}"><img src="/img/products/${photo}" alt="" width="90" height="90"></button>`).join('')}</div>
 </div>
 <div>
  <h1>${p.name}</h1>
  <p>${p.description}</p>
  <label>Choose Size
   <select data-size-select>${sizeOptions(p)}</select>
  </label>
  <p class="price big" data-price-label>₹550</p>
  <dl>
   <dt>Frame material</dt><dd>Metal</dd>
   <dt>Wall mounting</dt><dd>Separate adhesive-backed magnet included; no drilling or nails required</dd>
   <dt>Delivery charges</dt><dd>₹79 per order</dd>
   <dt>Processing time</dt><dd>2–3 working days</dd>
   <dt>Estimated delivery</dt><dd>4–7 working days after dispatch, subject to courier serviceability</dd>
  </dl>
  <h2>How to customize</h2>
  <p>Choose your original photo below. You can preview it before continuing.</p>
  <div class="photo-upload">
   <label for="customer-photo"><strong>Upload Your Photo</strong></label>
   <input id="customer-photo" data-photo-input type="file" accept="image/jpeg,image/png,image/webp">
   <p class="note">JPG, PNG or WEBP · Maximum size 10 MB</p>
   <div data-photo-preview class="photo-preview" hidden>
    <img alt="Your selected photo preview">
    <p data-photo-name></p>
    <button type="button" class="btn ghost" data-photo-remove>Remove Photo</button>
   </div>
  </div>
  <div class="btns">
   <button class="btn ghost" data-add-cart data-slug="${p.slug}" data-name="${esc(p.name)}" data-price="550" data-size="A4">Add to Cart</button>
   <button class="btn ghost" data-wishlist-toggle data-slug="${p.slug}" data-name="${esc(p.name)}" data-price="550">Wishlist</button>
  </div>
 </div>
</section>
${sec('You may also like', `<div class="grid">${relatedProducts(p).map(card).join('')}</div>`, 'alt')}`;
// Pages whose features arrive in later stages: say so honestly and offer a working route.
const soon = (title, text, extra = '') => head(title) + `<section class="wrap narrow center"><p>${text}</p>${extra}<div class="btns mid"><a class="btn" href="/shop/">Continue Shopping</a><a class="btn ghost" href="${wa('Hello FRAME WALA, I need help with an order.')}" ${ext}>WhatsApp Us</a></div></section>`;

const tbc = (t) => `<mark>[To be confirmed: ${t}]</mark>`;
const policy = (title, parts) => head(title) + `<article class="wrap narrow prose"><p class="draft">Draft. This policy is not final until the highlighted details are filled in and reviewed.</p>${parts.map(([h, p]) => `<h2>${h}</h2><p>${p}</p>`).join('')}<h2>Contact</h2><p>Email <a href="mailto:${site.email}">${site.email}</a> or call <a href="tel:${site.phoneIntl}">${site.phone}</a>.</p></article>`;

const faqs = [
  ['Are your products wooden frames?', 'No. Your photo is printed edge-to-edge on a flat, glossy metal panel, without a bulky outer frame.'],
  ['How does wall mounting work?', 'A separate adhesive-backed magnet is included. Stick the magnet to a suitable wall surface, then attach the metal panel directly to it. No drilling or nails required.'],
  ['Which sizes do you offer?', 'A4, A6 and custom frames.'],
  ['How do I order right now?', `Choose a frame and message us on WhatsApp at ${site.phone}. Online checkout is not open yet.`],
  ['How do I send my photo?', 'Send it to us on WhatsApp or email along with your instructions.'],
  ['What is the price?', 'A4 Metal Photo Panel: ₹550. A6 Metal Photo Panel: ₹650. Custom sizes are quoted separately.'],
  ['What are the delivery charges and timelines?', 'Delivery is ₹79 per order. Processing usually takes 2–3 working days and estimated delivery is 4–7 working days, subject to serviceability and courier conditions.'],
];

const contactCards = [
  ['WhatsApp Us', site.phone, site.whatsapp, true],
  ['Call Us', site.phone, `tel:${site.phoneIntl}`],
  ['Email Us', site.email, `mailto:${site.email}`],
  ['Instagram', site.instagramHandle, site.instagram, true],
].map(([t, v, h, out]) => `<a class="contact reveal" href="${h}"${out ? ' ' + ext : ''}><h2>${t}</h2><p>${v}</p></a>`).join('');

export const pages = [
  { path: '/', title: 'FRAME WALA | Customized Metal Photo Frames and Personalized Gifts', description: 'FRAME WALA makes customized metal photo frames in A4, A6 and custom sizes. Personalized photo gifts. Aapke Lamhe, Hamara Frame.', body: home },
  { path: '/shop/', title: 'Shop Metal Photo Frames | FRAME WALA', description: 'Shop personalized metal photo frames by category.', body: head('Shop', 'Choose your favourite collection.') + `<section class="wrap pad"><div class="grid"><article class="card"><div class="info"><h2>Anime & Pop Culture</h2><p>Explore all anime designs.</p><a class="btn" href="/category/anime/">Explore Anime</a></div></article><article class="card"><div class="info"><h2>Other Designs</h2><p>Explore our original FRAME WALA designs.</p><a class="btn" href="/category/classic/">Explore Designs</a></div></article><article class="card"><div class="info"><h2>Animal Collection</h2><p>Explore our animal-themed designs.</p><a class="btn" href="/category/animals/">Explore Animals</a></div></article></div></section>` },
  { path: '/category/anime/', title: 'Anime Collection | FRAME WALA', description: 'Explore anime-inspired metal panel designs.', body: categoryPage('anime', 'Anime & Pop Culture', 'Choose your favourite anime design.') },
  { path: '/category/classic/', title: 'Other Designs | FRAME WALA', description: 'Explore FRAME WALA original designs.', body: categoryPage('classic', 'Other Designs', 'Browse our existing designs.') },
  { path: '/category/animals/', title: 'Animal Collection | FRAME WALA', description: 'Explore animal-themed metal panel designs.', body: categoryPage('animal', 'Animal Collection', 'Choose your favourite animal design.') },
  ...products.map((p) => ({
    path: `/products/${p.slug}/`, title: `${p.name} | Personalized Photo Gift | FRAME WALA`, description: `${p.short} Customized ${p.name} by FRAME WALA.`, body: productPage(p),
    ld: [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Shop', '/shop/'], [p.name, `/products/${p.slug}/`]].map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: (site.url || '') + u })) }],
  })),
  { path: '/gallery/', title: 'Gallery | FRAME WALA Metal Photo Frames', description: 'Browse FRAME WALA metal photo frame styles in A4, A6 and custom sizes.', body: head('Gallery') + `<section class="wrap pad">${gallery(12)}</section>` },
  { path: '/about/', title: 'About Us | FRAME WALA', description: 'FRAME WALA creates customized metal photo frames and personalized gifts.', body: head('About Us', site.tagline) + `<article class="wrap narrow prose"><p>FRAME WALA creates customized metal photo frames and personalized gifts.</p><p>A photograph on a phone is easy to forget. In a frame, it stays where you can see it. You choose the moment, and we frame it in metal.</p><h2>What we make</h2><ul><li>A4 metal photo frames</li><li>A6 metal photo frames</li><li>Custom metal photo frames</li></ul><p><a class="btn" href="/shop/">Shop Now</a></p></article>` },
  { path: '/contact/', title: 'Contact Us | FRAME WALA', description: `Contact FRAME WALA on WhatsApp or phone at ${site.phone}, by email or on Instagram.`, body: head('Contact Us', 'We are happy to help with your frame.') + `<section class="wrap pad contacts">${contactCards}</section>` },
  { path: '/cart/', noindex: true, title: 'Your Cart | FRAME WALA', description: 'Your FRAME WALA cart.', body: head('Your Cart', 'Review your selected frames.') + '<section class="wrap narrow pad" data-cart-page><p>Loading cart...</p></section>' },
  { path: '/wishlist/', noindex: true, title: 'My Wishlist | FRAME WALA', description: 'Your saved FRAME WALA products.', body: head('My Wishlist', 'Your favourite frames.') + '<section class="wrap pad" data-wishlist-page><div class="grid"><p>Loading wishlist...</p></div></section>' },
  { path: '/checkout/', noindex: true, title: 'Checkout | FRAME WALA', description: 'FRAME WALA checkout.', body: head('Checkout', 'Your details and delivery information.') + `
<section class="wrap narrow pad checkout">
  <div class="review checkout-notice">
    <strong>Secure checkout setup in progress</strong>
    <p>This form is being prepared. Payment is not active yet. Do not enter real personal or payment details.</p>
  </div>
  <h2>Contact Details</h2>
  <form data-checkout-form>
    <label>Full Name *
      <input type="text" name="name" autocomplete="name" placeholder="Enter your full name" required>
    </label>
    <label>Mobile Number *
      <input type="tel" name="phone" inputmode="numeric" maxlength="10" placeholder="10-digit mobile number" required>
    </label>
    <label>Email Address (optional)
      <input type="email" name="email" autocomplete="email" placeholder="Enter your email">
    </label>
    <h2>Delivery Address</h2>
    <label>House / Flat / Building *
      <input type="text" name="address" autocomplete="address-line1" required>
    </label>
    <label>Street / Area *
      <input type="text" name="area" autocomplete="address-line2" required>
    </label>
    <label>City *
      <input type="text" name="city" autocomplete="address-level2" required>
    </label>
    <label>State *
      <input type="text" name="state" value="Maharashtra" autocomplete="address-level1" required>
    </label>
    <label>PIN Code *
      <input type="text" name="pincode" inputmode="numeric" maxlength="6" autocomplete="postal-code" placeholder="6-digit PIN code" required>
    </label>
    <h2>Order Summary</h2>
    <div class="review" data-checkout-summary>
      <p>Your cart summary will appear here.</p>
    </div>
    <button class="btn" type="button" disabled>Payment setup pending</button>
  </form>
</section>` },
  { path: '/track-order/', title: 'Track Order | FRAME WALA', description: 'Track your FRAME WALA order status.', body: soon('Track Order', 'Online tracking is not open yet. Send us your name and order details on WhatsApp for an update.', `<p>Once tracking opens, you will see these stages:</p><ol class="track">${['Order Placed', 'Payment Confirmed', 'Processing', 'Ready to Dispatch', 'Shipped', 'Out for Delivery', 'Delivered'].map((s) => `<li>${s}</li>`).join('')}</ol>`) },
  { path: '/faq/', title: 'FAQ | FRAME WALA Metal Photo Frames', description: 'Answers about FRAME WALA customized metal photo frames, sizes and ordering.', body: head('Frequently Asked Questions') + `<section class="wrap narrow pad">${faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`, ld: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] },
  { path: '/privacy-policy/', noindex: true, title: 'Privacy Policy | FRAME WALA', description: 'How FRAME WALA handles your information.', body: policy('Privacy Policy', [
    ['What we receive', 'When you order or contact us, we receive the details you send, such as your name, phone number, email, delivery address, photographs and instructions.'],
    ['How we use it', 'We use these details to prepare and deliver your order and to answer you. We do not publish your photographs without your permission.'],
    ['Sharing', `Details needed for delivery and payment are shared with the services that handle them: ${tbc('courier and payment providers')}.`],
    ['Retention and deletion', `Photographs and order records are kept for ${tbc('retention period')}. You can ask us to delete your data, subject to records we must keep by law.`],
  ]) },
  { path: '/terms/', noindex: true, title: 'Terms and Conditions | FRAME WALA', description: 'Terms for ordering from FRAME WALA.', body: policy('Terms and Conditions', [
    ['Your photographs', 'Send only photographs you own or have permission to use. We may decline unlawful or offensive content.'],
    ['Orders and prices', `An order is accepted when ${tbc('acceptance rule')}. Prices are those confirmed to you at the time of ordering.`],
    ['Print appearance', 'Colours can look different on a screen and in print. Low-resolution photos may print less sharply.'],
    ['Business details', `${tbc('legal business name, address, GST details if applicable, governing jurisdiction')}`],
  ]) },
  { path: '/shipping-policy/', noindex: true, title: 'Shipping Policy | FRAME WALA', description: 'FRAME WALA shipping information.', body: policy('Shipping Policy', [
    ['Where we deliver', 'Delivery is available to serviceable PIN codes. Availability is confirmed during order processing.'], ['Charges', 'A flat delivery charge of ₹79 per order is added at checkout.'], ['Timelines', 'Order processing usually takes 2–3 working days. Estimated delivery is 4–7 working days; actual delivery may vary by PIN code, courier partner and unforeseen delays.'], ['Delays and damage', 'If your parcel arrives damaged or you receive the wrong product, contact FRAME WALA within 48 hours of delivery and provide the required unboxing video and supporting photos.'],
  ]) },
  { path: '/refund-policy/', noindex: true, title: 'Return and Refund Policy | FRAME WALA', description: 'FRAME WALA returns and refunds.', body: policy('Return and Refund Policy', [
    ['Personalized products', 'Because each product is customized using the photograph and instructions supplied by the customer, change-of-mind returns are not accepted, except where applicable law requires otherwise.'],
    ['Mandatory unboxing video', 'For damage, defect or wrong-item claims, a continuous, unedited video is required. Start recording before opening the sealed parcel, clearly show the shipping label and all packaging, and continue until the product has been fully removed and inspected.'],
    ['Report within 48 hours', 'Contact us within 48 hours of delivery with your Order ID, continuous unboxing video and clear supporting photos. Claims are reviewed individually.'],
    ['Replacement or refund', 'If a claim is verified and approved, FRAME WALA will arrange an eligible replacement or refund as appropriate. This policy does not limit rights available under applicable consumer protection laws.'],
    ['Cancellations', 'Contact us as soon as possible. Customized orders may not be cancellable once production or personalization has started.'],
    ['Refund timing', 'For an approved refund, the refund method and expected processing time will be communicated to the customer.'],
  ]) },
];

export const notFound = { path: '/404.html', noindex: true, title: 'Page Not Found | FRAME WALA', description: 'This page could not be found.', body: `<section class="lost wrap center"><div class="hang" aria-hidden="true"><span>404</span></div><h1>This frame is empty</h1><p>The page you were looking for is not here.</p><div class="btns mid"><a class="btn" href="/">Go Home</a><a class="btn ghost" href="/shop/">Visit Shop</a></div></section>` };
