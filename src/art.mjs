// Illustrations of METAL frames, used until real product photographs are added.
const SIZES = { a4: [420, 590, 'A4'], a6: [300, 422, 'A6'], custom: [540, 400, 'CUSTOM'] };

export function art(kind, view = 'front') {
  const [w, h, label] = SIZES[kind];
  const x = (800 - w) / 2, y = (800 - h) / 2 - 10, b = 18, m = 12;
  const ix = x + b + m, iy = y + b + m, iw = w - 2 * (b + m), ih = h - 2 * (b + m);
  const transform = view === 'angle' ? 'translate(60 40) skewY(-5) scale(.86 .98)'
    : view === 'detail' ? `translate(400 400) scale(2.1) translate(${-x - 70} ${-y - 90})` : '';
  const metal = view === 'silver'
    ? ['#6d6f73', '#f2f3f5', '#9a9da3', '#ffffff', '#707378']
    : ['#6f5319', '#f7e3a1', '#a9822c', '#fff1bd', '#7a5c1d'];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
<defs>
<radialGradient id="bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#2b2822"/><stop offset="1" stop-color="#0b0b0c"/></radialGradient>
<linearGradient id="mt" x1="0" y1="0" x2="1" y2="1">${metal.map((c, i) => `<stop offset="${i / 4}" stop-color="${c}"/>`).join('')}</linearGradient>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3328"/><stop offset=".7" stop-color="#b8924a"/><stop offset="1" stop-color="#5a4520"/></linearGradient>
</defs>
<rect width="800" height="800" fill="url(#bg)"/>
<g transform="${transform}">
<rect x="${x + 14}" y="${y + 22}" width="${w}" height="${h}" rx="4" fill="#000" opacity=".55"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="url(#mt)"/>
<rect x="${x + b}" y="${y + b}" width="${w - 2 * b}" height="${h - 2 * b}" fill="#111"/>
<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="url(#sky)"/>
<circle cx="${ix + iw * .66}" cy="${iy + ih * .58}" r="${iw * .1}" fill="#ffe7ac"/>
<path d="M${ix} ${iy + ih * .78}Q${ix + iw * .3} ${iy + ih * .56} ${ix + iw * .55} ${iy + ih * .76}T${ix + iw} ${iy + ih * .7}V${iy + ih}H${ix}Z" fill="#15120c"/>
<path d="M${x + 2} ${y + h - 2}V${y + 2}H${x + w - 2}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
</g>
<text x="400" y="755" text-anchor="middle" font-family="sans-serif" font-size="22" letter-spacing="3" fill="#b9b2a3">${label} · ILLUSTRATION</text>
</svg>`;
}

export const views = [
  ['front', 'front view'], ['angle', 'angled view'], ['detail', 'close-up of the metal edge'],
];
