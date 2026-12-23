/**
 * Simple static server สำหรับเสิร์ฟทั้งสองแอป
 * ใช้ Node.js http module (ไม่ต้อง install เพิ่ม)
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3001;
const CLIP_MAKER_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  let filePath = '.' + req.url;

  // Default to index.html for root
  if (filePath === './') {
    filePath = './index.html';
  }

  // Handle routes:
  // / -> Object Drawing Workshop (dist/index.html)
  // /clip -> Animation Clip Builder (ฃc.html)
  // /test -> Integration test page
  // /renderer -> Clip Renderer (dist/renderer.html)
  // /renderer-bundle.js -> Engine bundle
  // /examples/* -> Example JSON files
  if (req.url === '/') {
    filePath = './dist/index.html';
  } else if (req.url === '/clip') {
    filePath = './ฃc.html';
  } else if (req.url === '/test') {
    filePath = './test-integration.html';
  } else if (req.url === '/renderer') {
    filePath = './dist/renderer.html';
  } else if (req.url === '/renderer-bundle.js') {
    filePath = './dist/renderer-bundle.js';
  } else if (req.url.startsWith('/dist/')) {
    filePath = '.' + req.url;
  } else if (req.url.startsWith('/examples/')) {
    filePath = '.' + req.url;
  }

  const extname = String(path.extname(filePath)).toLowerCase();
  const contentType = MIME_TYPES[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1><p><a href="/">Object Drawing Workshop</a> | <a href="/clip">Clip Builder</a></p>', 'utf-8');
      } else {
        res.writeHead(500);
        res.end('Server Error: ' + error.code, 'utf-8');
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`Clip Maker Server running at http://localhost:${PORT}/`);
  console.log(`  Object Drawing Workshop: http://localhost:${PORT}/`);
  console.log(`  Clip Builder: http://localhost:${PORT}/clip`);
  console.log(`  Renderer: http://localhost:${PORT}/renderer`);
  console.log(`  Examples: http://localhost:${PORT}/examples/`);
});
