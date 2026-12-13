import { rm, mkdir, cp, writeFile } from 'node:fs/promises';
import { site, products } from './src/config.mjs';
import { layout } from './src/layout.mjs';
import { pages, notFound } from './src/pages.mjs';
import { art, views } from './src/art.mjs';

await rm('dist', { recursive: true, force: true });
await cp('public', 'dist', { recursive: true });

for (const p of products)
  for (const [v] of views) await writeFile(`dist/img/${p.art}-${v}.svg`, art(p.art, v));

for (const page of pages) {
  await mkdir(`dist${page.path}`, { recursive: true });
  await writeFile(`dist${page.path}index.html`, layout(page));
}
await writeFile('dist/404.html', layout(notFound));

let robots = 'User-agent: *\nAllow: /\n';
if (site.url) {
  robots += `Sitemap: ${site.url}/sitemap.xml\n`;
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !p.noindex).map((p) => `<url><loc>${site.url}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
} else console.warn('Note: set site.url in src/config.mjs to generate sitemap.xml.');
await writeFile('dist/robots.txt', robots);
console.log(`Built ${pages.length + 1} pages into dist/`);
