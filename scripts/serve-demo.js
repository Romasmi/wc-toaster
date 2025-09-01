import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const PORT = 3000;
const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

// Simple mime map
const MIME = {
  '.html': 'text/html; charset=UTF-8',
  '.htm': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'text/javascript; charset=UTF-8',
  '.mjs': 'text/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.map': 'application/json; charset=UTF-8',
  '.txt': 'text/plain; charset=UTF-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.eot': 'application/vnd.ms-fontobject',
  '.wasm': 'application/wasm'
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, { 'Content-Length': Buffer.byteLength(body), ...headers });
  res.end(body);
}

function safeResolve(requestPath) {
  // Decode and normalize
  const decoded = decodeURIComponent(requestPath.split('?')[0]);
  let filePath = path.normalize(decoded);
  if (filePath === '/' || filePath === '') return path.join(projectRoot, 'demo', 'index.html');
  // If directory path ends with '/', try index.html
  const absPath = path.resolve(projectRoot, '.' + filePath);
  // Prevent directory traversal
  if (!absPath.startsWith(projectRoot)) return null;
  try {
    const stat = fs.statSync(absPath);
    if (stat.isDirectory()) {
      const idx = path.join(absPath, 'index.html');
      if (fs.existsSync(idx)) return idx;
      return null;
    }
    return absPath;
  } catch {
    return null;
  }
}

const server = http.createServer((req, res) => {
  if (!req.url) return send(res, 400, 'Bad Request');

  // Redirect root to /demo/
  if (req.url === '/' || req.url === '/demo') {
    res.statusCode = 302;
    res.setHeader('Location', '/demo/');
    return res.end();
  }

  const file = safeResolve(req.url);
  if (!file) {
    return send(res, 404, 'Not Found');
  }

  fs.readFile(file, (err, data) => {
    if (err) {
      return send(res, 500, 'Internal Server Error');
    }
    const ext = path.extname(file).toLowerCase();
    const type = MIME[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache' });
    res.end(data);
  });
});

server.on('listening', () => {
  const urlStr = `http://localhost:${PORT}`;
  console.log(`wc-toaster demo server running at ${urlStr}`);
  console.log('Serving /demo (and /dist) from project root');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Please stop the other process or change the port.`);
  } else {
    console.error(err);
  }
  process.exit(1);
});

server.listen(PORT, '127.0.0.1');
