// Local preview of dist/. Listens on this machine only.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// The assistant's function, so the preview works like the live site.
import assistant from '../netlify/functions/eterniti.mjs';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain' };

export function serve(port = 4173) {
  const server = createServer(async (req, res) => {
    try {
      let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (path === '/api/eterniti') {
        const chunks = [];
        for await (const c of req) chunks.push(c);
        const answer = await assistant(new Request(`http://${req.headers.host}${path}`, { method: req.method, headers: req.headers, ...(chunks.length && { body: Buffer.concat(chunks) }) }));
        res.writeHead(answer.status, { 'content-type': 'application/json' });
        return res.end(await answer.text());
      }
      if (path.endsWith('/')) path += 'index.html';
      const file = normalize(join(dist, path));
      if (!file.startsWith(dist + sep)) throw new Error('outside dist');
      if (!extname(file)) { res.writeHead(301, { location: `${path}/` }); return res.end(); }
      const body = await readFile(file);
      // Browsers need byte ranges to seek within a video.
      const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '');
      if (range && Number(range[1]) < body.length) {
        const start = Number(range[1]), end = Math.min(range[2] ? Number(range[2]) : Infinity, body.length - 1);
        res.writeHead(206, { 'content-type': types[extname(file)] ?? 'application/octet-stream', 'content-range': `bytes ${start}-${end}/${body.length}`, 'accept-ranges': 'bytes', 'cache-control': 'no-store' });
        return res.end(body.subarray(start, end + 1));
      }
      res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
      res.end(body);
    } catch {
      res.writeHead(404, { 'content-type': types['.html'] });
      res.end(await readFile(join(dist, '404.html')).catch(() => 'Not found'));
    }
  });
  return new Promise((ok, no) => server.once('error', no).listen(port, '127.0.0.1', () => ok(server)));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const server = await serve(Number(process.env.PORT) || 4173);
  console.log(`Preview: http://localhost:${server.address().port}/`);
}
