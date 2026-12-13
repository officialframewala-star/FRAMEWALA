import { site, products } from './config.mjs';
import { esc, wa, ext, svg } from './layout.mjs';
import { views } from './art.mjs';

const price = (p) => p.price == null ? 'Price to be announced' : `₹${p.price.toLocaleString('en-IN')}`;
const enquiry = (p) => wa(`Hello FRAME WALA, I would like to order the ${p.name}.`);

const img = (src, alt, eager) => `<span class="ph"><img src="${src}" alt="${esc(alt)}" width="800" height="800"${eager ? '' : ' loading="lazy"'}></span>`;

const card = (p) => `<article class="card reveal">
 <a href="/products/${p.slug}/">${img(`/img/${p.art}-front.svg`, `Illustration of the ${p.name}`)}</a>
 <button class="wish" data-wishlist-toggle data-slug="${p.slug}" data-name="${esc(p.name)}" data-price="${p.price ?? ''}" aria-label="Add ${p.name} to wishlist">${svg('heart')}</button>
 <div class="info">
  <h3><a href="/products/${p.slug}/">${p.name}</a></h3>
  <p>${p.short}</p>
  <p class="size">${p.size}</p>
  <p class="price">${price(p)}</p>
  <div class="btns">
   <button class="btn ghost" data-add-cart data-slug="${p.slug}" data-name="${esc(p.name)}" data-price="${p.price ?? ''}" ${p.price == null ? "disabled" : ""}>Add to Cart</button>
   <a class="btn" href="${enquiry(p)}" ${ext}>Buy on WhatsApp</a>
  </div>
  <a class="more" href="/products/${p.slug}/">View Details</a>
 </div>
</article>`;

const head = (title, sub) => `<section class="page-head"><div class="wrap"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div></section>`;
const sec = (title, inner, cls = '') => `<section class="band ${cls}"><div class="wrap"><h2 class="title reveal">${title}</h2>${inner}</div></section>`;

const steps = `<ol class="steps">
<li class="reveal"><h3>Choose a frame</h3><p>Pick A4, A6 or a custom metal frame.</p></li>
<li class="reveal"><h3>Send your photo</h3><p>Share it with us on WhatsApp, with any instructions.</p></li>
<li class="reveal"><h3>Confirm your order</h3><p>We confirm the price, details and delivery with you.</p></li>
<li class="reveal"><h3>Receive your frame</h3><p>Your memory arrives, framed in metal.</p></li>
</ol>`;

const gallery = (n) => {
  const all = products.flatMap((p) => views.map(([v, label]) => [`/img/${p.art}-${v}.svg`, `Illustration of ${p.name}, ${label}`]));
  return `<div class="grid tiles">${all.slice(0, n).map(([s, a]) => `<figure class="reveal">${img(s, a)}</figure>`).join('')}</div>`;
};
const illusNote = '<p class="note">These are illustrations. Photographs of our real metal frames will replace them.</p>';

const home = `
<section class="hero">
 <div class="wrap">
  <div class="logo-reveal"><img src="/img/logo-640.webp" srcset="/img/logo-640.webp 640w, /img/logo-1000.webp 1000w" sizes="(min-width:900px) 460px, 78vw" width="640" height="640" alt="FRAME WALA: ${site.tagline}" fetchpriority="high"></div>
  <div class="hero-text">
   <h1>Customized Metal Photo Frames</h1>
   <p class="tag">${site.tagline}</p>
   <p>Personalized gifts made from the moments you love.</p>
   <div class="btns">
    <a class="btn" href="/shop/">Shop Now</a>
    <a class="btn ghost" href="/gallery/">Explore Collection</a>
   </div>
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
${sec('Gallery', gallery(6) + illusNote + '<p class="center"><a class="btn ghost" href="/gallery/">View Gallery</a></p>', 'alt')}
${sec('How It Works', steps)}
${sec('Customer Reviews', `<div class="grid">${[1, 2, 3].map(() => '<div class="review reveal"><strong>Placeholder</strong><p>A real customer review will appear here.</p></div>').join('')}</div>`, 'alt')}
${sec('Follow Us on Instagram', `<p class="center reveal">See our latest work at ${site.instagramHandle}.</p><p class="center"><a class="btn ghost" href="${site.instagram}" ${ext}>Open Instagram</a></p>`)}
${sec('Newsletter', `<p class="center reveal">To hear about new frames and offers, send us a subscribe request by email.</p><p class="center"><a class="btn" href="mailto:${site.email}?subject=${encodeURIComponent('Subscribe me to FRAME WALA updates')}">Subscribe by Email</a></p>`, 'alt')}`;

const productPage = (p) => `
<div class="wrap crumbs"><a href="/">Home</a> / <a href="/shop/">Shop</a> / <span>${p.name}</span></div>
<section class="wrap product">
 <div class="shots">
  <div class="main-shot">${img(`/img/${p.art}-front.svg`, `Illustration of ${p.name}, front view`, true)}</div>
  <div class="thumbs">${views.map(([v, label], i) => `<button data-src="/img/${p.art}-${v}.svg" data-alt="Illustration of ${p.name}, ${label}" aria-pressed="${i === 0}" aria-label="Show ${label}"><img src="/img/${p.art}-${v}.svg" alt="" width="90" height="90"></button>`).join('')}</div>
  ${illusNote}
 </div>
 <div>
  <h1>${p.name}</h1>
  <p class="price big">${price(p)}</p>
  <p>${p.description}</p>
  <dl>
   <dt>Size</dt><dd>${p.size}</dd>
   <dt>Frame material</dt><dd>Metal</dd>
   <dt>Outer dimensions and finish</dt><dd>To be confirmed</dd>
   <dt>Gift wrapping</dt><dd>Ask us when ordering</dd>
   <dt>Wall mounting</dt><dd>Separate adhesive-backed magnet included; no drilling or nails required</dd>
   <dt>Delivery charges</dt><dd>₹79 per order, shown at checkout</dd>
   <dt>Processing time</dt><dd>2–3 working days</dd>
   <dt>Estimated delivery</dt><dd>4–7 working days after dispatch/processing, subject to serviceability and courier conditions</dd>
  </dl>
  <h2>How to customize</h2>
  <p>Send a clear, original photo on WhatsApp and tell us about any cropping, text or other requests. Online photo upload is not open yet.</p>
  <div class="btns">
   <a class="btn" href="${enquiry(p)}" ${ext}>Buy on WhatsApp</a>
   <button class="btn ghost" data-add-cart data-slug="${p.slug}" data-name="${esc(p.name)}" data-price="${p.price ?? ''}" ${p.price == null ? "disabled" : ""}>Add to Cart</button>
   <button class="btn ghost" data-wishlist-toggle data-slug="${p.slug}" data-name="${esc(p.name)}" data-price="${p.price ?? ''}">Wishlist</button>
  </div>
 </div>
</section>
${sec('You may also like', `<div class="grid">${products.filter((x) => x !== p).map(card).join('')}</div>`, 'alt')}`;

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
  { path: '/shop/', title: 'Shop Metal Photo Frames | FRAME WALA', description: 'Shop A4, A6 and customized metal photo frames from FRAME WALA.', body: head('Shop', 'Personalized metal photo frames.') + `<section class="wrap pad"><div class="grid">${products.map(card).join('')}</div></section>` },
  ...products.map((p) => ({
    path: `/products/${p.slug}/`, title: `${p.name} | Personalized Photo Gift | FRAME WALA`, description: `${p.short} Customized ${p.name} by FRAME WALA.`, body: productPage(p),
    ld: [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Shop', '/shop/'], [p.name, `/products/${p.slug}/`]].map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: (site.url || '') + u })) }],
  })),
  { path: '/gallery/', title: 'Gallery | FRAME WALA Metal Photo Frames', description: 'Browse FRAME WALA metal photo frame styles in A4, A6 and custom sizes.', body: head('Gallery') + `<section class="wrap pad">${gallery(12)}${illusNote}</section>` },
  { path: '/about/', title: 'About Us | FRAME WALA', description: 'FRAME WALA creates customized metal photo frames and personalized gifts.', body: head('About Us', site.tagline) + `<article class="wrap narrow prose"><p>FRAME WALA creates customized metal photo frames and personalized gifts.</p><p>A photograph on a phone is easy to forget. In a frame, it stays where you can see it. You choose the moment, and we frame it in metal.</p><h2>What we make</h2><ul><li>A4 metal photo frames</li><li>A6 metal photo frames</li><li>Custom metal photo frames</li></ul><p><a class="btn" href="/shop/">Shop Now</a></p></article>` },
  { path: '/contact/', title: 'Contact Us | FRAME WALA', description: `Contact FRAME WALA on WhatsApp or phone at ${site.phone}, by email or on Instagram.`, body: head('Contact Us', 'We are happy to help with your frame.') + `<section class="wrap pad contacts">${contactCards}</section>` },
  { path: '/cart/', noindex: true, title: 'Your Cart | FRAME WALA', description: 'Your FRAME WALA cart.', body: head('Your Cart', 'Review your selected frames.') + '<section class="wrap narrow pad" data-cart-page><p>Loading cart...</p></section>' },
  { path: '/wishlist/', noindex: true, title: 'My Wishlist | FRAME WALA', description: 'Your saved FRAME WALA products.', body: head('My Wishlist', 'Your favourite frames.') + '<section class="wrap pad" data-wishlist-page><div class="grid"><p>Loading wishlist...</p></div></section>' },
  { path: '/checkout/', noindex: true, title: 'Checkout | FRAME WALA', description: 'FRAME WALA checkout.', body: soon('Checkout', 'Online checkout and payment are not open yet. Please do not send card or bank details to anyone claiming to take payment through this page.') },
  { path: '/login/', noindex: true, title: 'Customer Login | FRAME WALA', description: 'FRAME WALA customer login.', body: head('Customer Login', 'Sign in securely with your mobile number.') + '<section class="wrap narrow pad"><div class="review auth-box" data-auth-box><label for="auth-phone">Mobile number</label><div class="auth-phone"><span>+91</span><input id="auth-phone" type="tel" inputmode="numeric" maxlength="10" placeholder="10-digit mobile number" autocomplete="tel-national"></div><button class="btn" type="button" data-send-otp>Send OTP</button><div id="recaptcha-container"></div><div data-otp-area hidden><label for="auth-otp">Enter OTP</label><input id="auth-otp" type="text" inputmode="numeric" maxlength="6" placeholder="6-digit OTP" autocomplete="one-time-code"><button class="btn" type="button" data-verify-otp>Verify OTP</button></div><p data-auth-message role="status"></p><p>New here? <a href="/signup/">Create account</a>.</p></div></section>' },
  { path: '/signup/', noindex: true, title: 'Create Account | FRAME WALA', description: 'Create a FRAME WALA account.', body: head('Create Account', 'Create your account using mobile OTP verification.') + '<section class="wrap narrow pad"><div class="review auth-box" data-auth-box><label for="auth-phone">Mobile number</label><div class="auth-phone"><span>+91</span><input id="auth-phone" type="tel" inputmode="numeric" maxlength="10" placeholder="10-digit mobile number" autocomplete="tel-national"></div><button class="btn" type="button" data-send-otp>Send OTP</button><div id="recaptcha-container"></div><div data-otp-area hidden><label for="auth-otp">Enter OTP</label><input id="auth-otp" type="text" inputmode="numeric" maxlength="6" placeholder="6-digit OTP" autocomplete="one-time-code"><button class="btn" type="button" data-verify-otp>Verify OTP</button></div><p data-auth-message role="status"></p><p>Already registered? <a href="/login/">Login</a>.</p></div></section>' },
  { path: '/account/', noindex: true, title: 'My Account | FRAME WALA', description: 'Your FRAME WALA account.', body: head('My Account', 'Your FRAME WALA customer account.') + '<section class="wrap narrow pad"><div class="review" data-account-page><p>Checking your login...</p></div></section>' },
  { path: '/account/orders/', noindex: true, title: 'My Orders | FRAME WALA', description: 'Your FRAME WALA orders.', body: soon('My Orders', 'Online order history is not open yet. Message us for an update on your order.') },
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
