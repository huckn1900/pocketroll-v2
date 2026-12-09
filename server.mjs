// scratch/static-serve.mjs — zero-dependency static server for local UI work.
// usage: node scratch/static-serve.mjs <port> <rootDir>
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const port = Number(process.argv[2] || 8123);
const root = path.resolve(process.argv[3] || '.');
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json',
  '.ico': 'image/x-icon', '.txt': 'text/plain',
};
createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  let rel = decodeURIComponent(url.pathname);
  if (rel === '/' || rel.endsWith('/')) rel += 'index.html';
  let p = path.normalize(path.join(root, rel));
  if (!p.startsWith(root)) { res.writeHead(403); res.end(); return; }
  try {
    const buf = await readFile(p);
    res.writeHead(200, { 'content-type': MIME[path.extname(p).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(buf);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain' }); res.end('404');
  }
}).listen(port, '127.0.0.1', () => console.log('serving ' + root + ' on ' + port));