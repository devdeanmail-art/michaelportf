import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'dist');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain' };
const server = http.createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    let requested = path.normalize(path.join(root, pathname));
    if (!requested.startsWith(root)) throw new Error('Invalid path');
    let stat;
    try { stat = await fs.stat(requested); } catch { stat = null; }
    if (stat?.isDirectory()) requested = path.join(requested, 'index.html');
    else if (!stat && !path.extname(requested)) requested = path.join(requested, 'index.html');
    const data = await fs.readFile(requested);
    res.writeHead(200, { 'Content-Type': types[path.extname(requested)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>404 — Page not found</h1><p><a href="/">Return to the home page</a></p>');
  }
});
server.listen(4173, '0.0.0.0', () => console.log('Preview server ready at http://localhost:4173'));
