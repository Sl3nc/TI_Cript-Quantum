import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { watch } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const port = Number(process.env.PORT ?? 8000);

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2'
};

const reloadClients = new Set();
const watchedExtensions = new Set(['.md', '.css', '.html']);

function broadcastReload() {
  for (const client of reloadClients) client.write('data: reload\n\n');
}

function watchForChanges() {
  let timer;
  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(broadcastReload, 150);
  };

  for (const dir of [root, join(root, 'css')]) {
    watch(dir, (_event, filename) => {
      if (!filename) return schedule();
      if (watchedExtensions.has(extname(filename.toString()).toLowerCase())) schedule();
    });
  }

  setInterval(() => {
    for (const client of reloadClients) client.write(': ping\n\n');
  }, 25000).unref();
}

async function resolveFile(pathname) {
  const target = resolve(join(root, normalize(decodeURIComponent(pathname))));
  if (target !== root && !target.startsWith(root + '/')) return null;

  try {
    const info = await stat(target);
    return info.isDirectory() ? join(target, 'index.html') : target;
  } catch {
    return null;
  }
}

const server = createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;

  if (pathname === '/__reload') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no'
    });
    res.write('retry: 1000\n\n');
    reloadClients.add(res);
    req.on('close', () => reloadClients.delete(res));
    return;
  }

  const file = await resolveFile(pathname === '/' ? '/index.html' : pathname);

  if (!file) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 - arquivo nao encontrado');
    return;
  }

  try {
    const body = await readFile(file);
    res.writeHead(200, {
      'Content-Type': mime[extname(file).toLowerCase()] ?? 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    res.end(body);
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('500 - erro ao ler o arquivo');
  }
});

server.listen(port, () => {
  watchForChanges();
  console.log(`Slides em http://localhost:${port}/`);
  console.log('Recarga automatica ativa: salvar slides.md ou css/theme.css atualiza o navegador.');
  console.log(`Exportar PDF: abra http://localhost:${port}/?print-pdf e use Imprimir > Salvar como PDF`);
});
