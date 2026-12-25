import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('dist');
const files = [];
async function walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else files.push(full);
  }
}
await walk(root);
const html = files.filter(file => file.endsWith('.html'));
if (html.length !== 11) throw new Error(`Expected 11 HTML pages, found ${html.length}`);

const routes = ['', 'profile', 'leadership', 'career', 'fieldwork', 'innovation', 'welfare', 'engagements', 'insights', 'publications', 'contact'];
for (const [index, route] of routes.entries()) {
  const file = route ? path.join(root, route, 'index.html') : path.join(root, 'index.html');
  const content = await fs.readFile(file, 'utf8');
  for (const required of ['<title>', 'name="description"', 'rel="canonical"', 'michaelmulinge.co.ke', 'data-photo-gallery', 'site.css', 'portfolio-v23.css', 'site.js', 'NOT AN OFFICIAL UNITED NATIONS WEBSITE']) {
    if (!content.includes(required)) throw new Error(`${path.relative(root, file)} is missing ${required}`);
  }
  if (index === 0 && !content.includes('hero-award-card')) throw new Error('Homepage is missing the owner-supplied real photograph');
  if (index > 0 && (!content.includes('hero-photo-stack') || !content.includes('hero-photo-main') || !content.includes('hero-photo-float'))) {
    throw new Error(`${path.relative(root, file)} is missing its photographic hero composition`);
  }
  if (!content.includes('gallery-seed')) throw new Error(`${path.relative(root, file)} is missing its real-photo fallback card`);
  if (content.includes('MK') && /class="(?:brand-symbol|hero-art-core)[^"]*"[^>]*>\s*MK/.test(content)) {
    throw new Error(`${path.relative(root, file)} contains an MK monogram placeholder`);
  }
  const internal = [...content.matchAll(/(?:href|src)="(\/(?!\/)[^"]*)"/g)].map(match => match[1]);
  for (const target of internal) {
    const pathname = new URL(target, 'https://local.test').pathname;
    const candidate = pathname.endsWith('/')
      ? path.join(root, pathname.slice(1), 'index.html')
      : path.join(root, pathname.slice(1));
    try { await fs.access(candidate); }
    catch { throw new Error(`${path.relative(root, file)} references missing local file ${target}`); }
  }
}

const galleryPath = path.join(root, 'photos', 'gallery.json');
const manifest = JSON.parse(await fs.readFile(galleryPath, 'utf8'));
const slugs = ['home', 'profile', 'leadership', 'career', 'fieldwork', 'innovation', 'welfare', 'engagements', 'insights', 'publications', 'contact'];
let photoCount = 0;
let localCount = 0;
let remoteCount = 0;
for (const slug of slugs) {
  if (!Array.isArray(manifest[slug]) || manifest[slug].length === 0) throw new Error(`The ${slug} gallery is empty or missing`);
  for (const item of manifest[slug]) {
    if (!item.src || !item.alt || !item.caption) throw new Error(`The ${slug} gallery contains a photo without src, alt text or caption`);
    if (/^https:\/\//i.test(item.src)) {
      if (!item.sourceUrl) throw new Error(`External image in ${slug} is missing a source link`);
      if (/\.pdf(?:$|\?)/i.test(item.src)) throw new Error(`A PDF was incorrectly added as an image in ${slug}`);
      remoteCount++;
    } else if (item.src.startsWith('/')) {
      const local = path.join(root, item.src.replace(/^\//, ''));
      try { await fs.access(local); }
      catch { throw new Error(`Local gallery image is missing: ${item.src}`); }
      localCount++;
    }
    photoCount++;
  }
}
if (localCount < 5) throw new Error(`Expected owner-supplied photographs in at least five galleries, found ${localCount} local entries`);

const localOwnerPhoto = path.join(root, 'photos', 'home', 'michael-kitivi-award-presentation.webp');
await fs.access(localOwnerPhoto);
for (const asset of ['assets/site.css', 'assets/portfolio-v23.css', 'assets/site.js', 'assets/favicon.png', 'photos/gallery.json']) await fs.access(path.join(root, asset));
const sitemap = await fs.readFile(path.join(root, 'sitemap.xml'), 'utf8');
if (!sitemap.includes('https://michaelmulinge.co.ke/')) throw new Error('Sitemap is missing the production domain');
const robots = await fs.readFile(path.join(root, 'robots.txt'), 'utf8');
if (!robots.includes('https://michaelmulinge.co.ke/sitemap.xml')) throw new Error('robots.txt is missing the production sitemap URL');
const css = await fs.readFile(path.join(root, 'assets', 'portfolio-v23.css'), 'utf8');
for (const marker of ['max-width:280px', 'max-width:320px', 'prefers-reduced-motion:reduce', '.hero-photo-stack', '.moment-photo', '.contact-photo-stage', '.welfare-orbit']) {
  if (!css.includes(marker)) throw new Error(`Responsive/animation stylesheet is missing ${marker}`);
}

console.log(`✓ Checked ${html.length} static pages, canonical SEO metadata, navigation and internal links.`);
console.log(`✓ Checked ${photoCount} gallery entries across ${slugs.length} pages (${localCount} local, ${remoteCount} publisher-hosted).`);
console.log('✓ Checked the supplied photograph, real-photo hero compositions, image credits and local asset references.');
console.log('✓ Checked phone breakpoints down to 280px, landscape rules and reduced-motion accessibility.');
console.log('✓ Checked production domain, sitemap and robots.txt.');
