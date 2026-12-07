// serve.ts — a tiny static server for play-testing (Node 22, standard
// library only). Serves game/ at http://localhost:8080. Not part of the
// entry: main.ts hands in game/ and screenshots/ only.

import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const GAME = resolve(join(fileURLToPath(new URL('.', import.meta.url)), 'game'));
const MIME: Record<string, string> = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
};

const server = createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = resolve(join(GAME, normalize(p)));
  if (file !== GAME && !file.startsWith(GAME + sep)) {
    res.writeHead(403).end();
    return;
  }
  try {
    if (!statSync(file).isFile()) throw new Error('not a file');
    res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(res);
  } catch {
    res.writeHead(404).end('not found');
  }
});

server.listen(Number(process.env.PORT ?? 8080), '127.0.0.1', () => {
  console.log(`Lantern Keeper at http://localhost:${process.env.PORT ?? 8080}`);
});
