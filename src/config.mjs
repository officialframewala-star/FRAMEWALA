// EDIT THIS FILE to update business details, prices and product information.
export const site = {
  name: 'FRAME WALA',
  tagline: 'Aapke Lamhe, Hamara Frame.',
  // Your live address, e.g. 'https://example.com' (no trailing slash).
  // Needed for sitemap.xml, canonical links and social previews.
  url: '',
  email: 'officialframewala@gmail.com',
  phone: '9653122382',
  phoneIntl: '+919653122382',
  whatsapp: 'https://wa.me/919653122382',
  instagram: 'https://www.instagram.com/officialframewala',
  instagramHandle: '@officialframewala',
};

// price: a number in rupees (e.g. 499), or null while undecided.
export const products = [
  {
    slug: 'a4-metal-photo-frame', name: 'A4 Metal Photo Frame', art: 'a4', price: 550,
    short: 'A glossy, borderless metal photo panel for your favourite A4 photo.',
    description: 'Your photograph is printed edge-to-edge on a flat metal panel with a glossy finish. Includes a separate adhesive-backed magnet for wall mounting: stick the magnet to a suitable wall surface, then attach the metal panel directly to it. No drilling or nails required.',
    size: 'A4 photo (210 × 297 mm paper size)',
  },
  {
    slug: 'a6-metal-photo-frame', name: 'A6 Metal Photo Frame', art: 'a6', price: 650,
    short: 'A compact, glossy, borderless metal photo panel in A6 size.',
    description: 'A compact photograph printed edge-to-edge on a flat metal panel with a glossy finish. Includes a separate adhesive-backed magnet for wall mounting: stick the magnet to a suitable wall surface, then attach the metal panel directly to it. No drilling or nails required.',
    size: 'A6 photo (105 × 148 mm paper size)',
  },
  {
    slug: 'custom-metal-photo-frame', name: 'Custom Metal Photo Frame', art: 'custom', price: null,
    short: 'Tell us what you have in mind and we will discuss it.',
    description: 'Have a different size or idea in mind? Share your photo and requirements with us, and we will confirm what is possible and the price before you order.',
    size: 'Custom: confirmed with you before ordering',
  },
];
