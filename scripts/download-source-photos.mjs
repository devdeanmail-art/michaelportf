import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const photoRoot = path.join(root, 'public', 'photos');
const sourcesPath = path.join(photoRoot, 'sources.json');
const captionsPath = path.join(photoRoot, 'captions.json');
const sources = JSON.parse(await fs.readFile(sourcesPath, 'utf8'));
const captions = JSON.parse(await fs.readFile(captionsPath, 'utf8'));
const extensionByType = new Map([
  ['image/jpeg', '.jpg'], ['image/png', '.png'], ['image/webp', '.webp'],
  ['image/avif', '.avif'], ['image/gif', '.gif']
]);
let downloaded = 0;
let retained = 0;

for (const [slug, items] of Object.entries(sources)) {
  if (!Array.isArray(items)) continue;
  const remaining = [];
  for (let index = 0; index < items.length; index++) {
    const item = items[index];
    if (!item?.src || !/^https:\/\//i.test(item.src)) { remaining.push(item); continue; }
    try {
      const response = await fetch(item.src, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; MichaelKitiviPortfolio/2.3)' },
        signal: AbortSignal.timeout(25000)
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const type = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
      const extension = extensionByType.get(type);
      if (!extension) throw new Error(`Expected an image, received ${type || 'unknown content type'}`);
      const bytes = Buffer.from(await response.arrayBuffer());
      if (!bytes.length || bytes.length > 20 * 1024 * 1024) throw new Error(`Image size outside allowed range (${bytes.length} bytes)`);
      const host = new URL(item.src).hostname.replace(/^www\./, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '');
      const filename = `${String(index + 1).padStart(2, '0')}-${host}${extension}`;
      await fs.mkdir(path.join(photoRoot, slug), { recursive: true });
      await fs.writeFile(path.join(photoRoot, slug, filename), bytes);
      captions[slug] ||= {};
      captions[slug][filename] = {
        caption: item.caption || 'Institutional photograph',
        alt: item.alt || item.caption || 'Institutional photograph',
        credit: item.credit || '',
        sourceUrl: item.sourceUrl || item.src
      };
      downloaded++;
      console.log(`✓ ${slug}/${filename}`);
    } catch (error) {
      remaining.push(item);
      retained++;
      console.warn(`! Kept publisher-hosted image for ${slug}: ${item.src} (${error.message})`);
    }
  }
  sources[slug] = remaining;
}

await fs.writeFile(captionsPath, `${JSON.stringify(captions, null, 2)}\n`);
await fs.writeFile(sourcesPath, `${JSON.stringify(sources, null, 2)}\n`);
console.log(`\nDownloaded ${downloaded} image(s) into public/photos/.`);
console.log(`Retained ${retained} publisher-hosted image(s) that could not be downloaded.`);
console.log('Run npm run build && npm run check to include downloaded media in dist/.');
