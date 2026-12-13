import { site } from './config.mjs';

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const wa = (text) => `${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const ext = 'target="_blank" rel="noopener noreferrer"';

const nav = [['/', 'Home'], ['/shop/', 'Shop'], ['/gallery/', 'Gallery'], ['/about/', 'About'], ['/track-order/', 'Track Order'], ['/contact/', 'Contact']];

const icon = {
  heart: '<path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10z"/>',
  bag: '<path d="M5 8h14l-1 12H6L5 8zm4 0V6a3 3 0 0 1 6 0v2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>',
};
export const svg = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${icon[n]}</svg>`;

export function layout({ path, title, description, body, noindex = false, ld = [] }) {
  const abs = (p) => site.url + p;
  const data = [{ '@context': 'https://schema.org', '@type': 'Organization', name: site.name, slogan: site.tagline, email: site.email, telephone: site.phoneIntl, sameAs: [site.instagram], ...(site.url && { url: site.url, logo: abs('/img/frame-wala-logo.png') }) }, ...ld];
  const links = (list) => list.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('');
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
${site.url && !noindex ? `<link rel="canonical" href="${abs(path)}">` : ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
${site.url ? `<meta property="og:url" content="${abs(path)}"><meta property="og:image" content="${abs('/img/og.jpg')}">` : ''}
<meta name="theme-color" content="#000000">
<link rel="icon" href="/img/favicon.png">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="preload" href="/fonts/CrimsonText-SemiBold.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="/css/style.css">
<script src="/js/head.js"></script>
<script src="/js/main.js" defer></script>
<script type="module" src="/js/auth.js"></script>
${data.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
 <div class="wrap bar">
  <a class="brand" href="/"><img src="/img/frame-wala-logo.png" width="56" height="56" alt="FRAME WALA logo"><span>FRAME WALA</span></a>
  <button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main"><ul>${nav.map(([h, t]) => `<li><a href="${h}"${h === path ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul></nav>
  <div class="icons">
   <a href="/account/" aria-label="My account">${svg('user')}</a>
   <a href="/wishlist/" aria-label="Wishlist">${svg('heart')}<span data-wishlist-count>0</span></a>
   <a href="/cart/" aria-label="Cart">${svg('bag')}<span data-cart-count>0</span></a>
  </div>
 </div>
</header>
<main id="main">
${body}
</main>
<footer>
 <div class="wrap cols">
  <div>
   <img src="/img/frame-wala-logo.png" width="150" height="150" alt="FRAME WALA official logo" loading="lazy">
   <p class="tag">${site.tagline}</p>
  </div>
  <div><h2>Quick Links</h2><ul>${links([...nav, ['/faq/', 'FAQ'], ['/login/', 'Login'], ['/signup/', 'Sign Up'], ['/account/orders/', 'My Orders']])}</ul></div>
  <div><h2>Shop</h2><ul>${links([['/products/a4-metal-photo-frame/', 'A4 Metal Frames'], ['/products/a6-metal-photo-frame/', 'A6 Metal Frames'], ['/products/custom-metal-photo-frame/', 'Custom Metal Frames']])}</ul>
   <h2>Policies</h2><ul>${links([['/privacy-policy/', 'Privacy Policy'], ['/terms/', 'Terms and Conditions'], ['/shipping-policy/', 'Shipping Policy'], ['/refund-policy/', 'Return and Refund Policy']])}</ul></div>
  <div><h2>Contact</h2><ul>
   <li><a href="mailto:${site.email}">${site.email}</a></li>
   <li><a href="tel:${site.phoneIntl}">${site.phone}</a></li>
   <li><a href="${site.whatsapp}" ${ext}>WhatsApp</a></li>
   <li><a href="${site.instagram}" ${ext}>Instagram ${site.instagramHandle}</a></li>
  </ul></div>
 </div>
 <p class="copy">© ${new Date().getFullYear()} ${site.name}. All rights reserved.</p>
</footer>
<div class="toast" role="status" aria-live="polite"></div>
</body>
</html>`;
}
