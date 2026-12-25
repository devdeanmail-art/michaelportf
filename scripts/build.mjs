import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildPages } from '../src/render.mjs';
import { SITE } from '../src/data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');
const publicDir = path.join(root, 'public');

await fs.rm(out, { recursive: true, force: true });
await fs.mkdir(out, { recursive: true });

for (const page of buildPages()) {
  const target = path.join(out, page.file);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, page.html, 'utf8');
}

await fs.cp(publicDir, out, { recursive: true });
const generatedAt = new Date().toISOString();
await fs.writeFile(path.join(out, 'build-info.json'), JSON.stringify({ name: SITE.name, generatedAt, pages: buildPages().length, builder: 'Node.js static portfolio builder' }, null, 2));

const routes = ['', '/profile/', '/leadership/', '/career/', '/fieldwork/', '/innovation/', '/welfare/', '/engagements/', '/insights/', '/publications/', '/contact/'];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(route => `<url><loc>${SITE.url}${route}</loc></url>`).join('')}</urlset>`;
await fs.writeFile(path.join(out, 'sitemap.xml'), sitemap);

// Build a page-specific photo manifest from files placed in public/photos/<page>/.
const photoRoot = path.join(publicDir, 'photos');
const galleryManifest = {};
const captionFile = path.join(photoRoot, 'captions.json');
const sourceFile = path.join(photoRoot, 'sources.json');
let captionOverrides = {};
let sourceImages = {};
try { captionOverrides = JSON.parse(await fs.readFile(captionFile, 'utf8')); }
catch (error) { if (error.code !== 'ENOENT') throw new Error(`Could not parse public/photos/captions.json: ${error.message}`); }
try { sourceImages = JSON.parse(await fs.readFile(sourceFile, 'utf8')); }
catch (error) { if (error.code !== 'ENOENT') throw new Error(`Could not parse public/photos/sources.json: ${error.message}`); }
const allowedImage = /\.(?:jpe?g|png|webp|avif|gif)$/i;
const pageSlugs = ['home', 'profile', 'leadership', 'career', 'fieldwork', 'innovation', 'welfare', 'engagements', 'insights', 'publications', 'contact'];
const toTitle = (filename) => path.basename(filename, path.extname(filename)).replace(/[._-]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/\b\w/g, c => c.toUpperCase());
for (const slug of pageSlugs) {
  const folder = path.join(photoRoot, slug);
  await fs.mkdir(folder, { recursive: true });
  const entries = (await fs.readdir(folder, { withFileTypes: true })).filter(entry => entry.isFile() && allowedImage.test(entry.name)).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  galleryManifest[slug] = entries.map(entry => {
    const override = captionOverrides?.[slug]?.[entry.name] || {};
    const caption = override.caption || toTitle(entry.name);
    return { src: `/photos/${slug}/${encodeURIComponent(entry.name)}`, alt: override.alt || caption, caption, credit: override.credit || '', sourceUrl: override.sourceUrl || '' };
  });
  const remote = Array.isArray(sourceImages[slug]) ? sourceImages[slug] : [];
  for (const item of remote) {
    if (!item || typeof item.src !== 'string' || !/^https:\/\//i.test(item.src)) throw new Error(`Invalid remote photo entry in sources.json for ${slug}`);
    galleryManifest[slug].push({ src: item.src, alt: String(item.alt || item.caption || 'Portfolio photograph'), caption: String(item.caption || 'Portfolio photograph'), credit: String(item.credit || ''), sourceUrl: String(item.sourceUrl || '') });
  }
}
await fs.writeFile(path.join(out, 'photos', 'gallery.json'), JSON.stringify(galleryManifest, null, 2));
const photoCount = Object.values(galleryManifest).reduce((sum, images) => sum + images.length, 0);

// Guardrails: ensure every route has a document and common assets were copied.
for (const route of routes) {
  const file = route ? path.join(out, route.slice(1), 'index.html') : path.join(out, 'index.html');
  await fs.access(file);
}
for (const asset of ['assets/site.css', 'assets/site.js', 'assets/favicon.png', 'photos/gallery.json']) await fs.access(path.join(out, asset));
console.log(`\n✓ Built ${routes.length} static routes into dist/`);
console.log(`✓ Discovered ${photoCount} page-specific photo(s) across ${pageSlugs.length} galleries`);
console.log('✓ Shared CSS, JavaScript, favicon and SEO sitemap copied');
console.log('✓ Static export ready for cPanel / Apache / Nginx hosting');
console.log(`\n✓ Canonical domain and sitemap configured for ${SITE.url}`);
