/**
 * Serves the finished site the way GitHub Pages does: the index.html of a folder, a detour for an address without its last slash,
 * and 404.html for everything that does not exist. `npm run preview`, and the tests, use it.
 */
import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { pathToFileURL } from 'node:url';

const TYPES = {
  '.avif': 'image/avif', '.css': 'text/css', '.html': 'text/html; charset=utf-8', '.ico': 'image/x-icon', '.js': 'text/javascript', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml',
};
const kind = (path) => {
  const found = statSync(path, { throwIfNoEntry: false });
  if (!found) return 'nothing';
  return found.isDirectory() ? 'folder' : 'file';
};

export const serve = (port) => new Promise((ready) => {
  const server = createServer((request, response) => {
    const { pathname } = new URL(request.url ?? '/', 'http://localhost');
    let file = join('dist', normalize(decodeURIComponent(pathname)));
    if (kind(file) === 'folder') {
      if (!pathname.endsWith('/')) return response.writeHead(301, { location: `${pathname}/` }).end();
      file = join(file, 'index.html');
    }
    const there = kind(file) === 'file';
    if (!there) file = join('dist', '404.html');
    response.writeHead(there ? 200 : 404, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
    return createReadStream(file).pipe(response);
  });
  server.listen(port, () => ready(server));
});

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const port = Number(process.argv[2] ?? 4321);
  await serve(port);
  console.log(`http://localhost:${port}`);
}
