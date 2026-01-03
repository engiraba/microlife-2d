// Minimal static server to serve the 'dist' folder for Lighthouse and local testing
// Usage: node scripts/serve-dist.js [port]

const http = require('http');
const fs = require('fs');
const path = require('path');

const port = parseInt(process.argv[2], 10) || 8085;
const dist = path.join(__dirname, '..', 'dist');

function send404(res) {
  res.statusCode = 404; res.end('Not found');
}

const server = http.createServer((req, res) => {
  try {
    let filePath = path.join(dist, decodeURIComponent(req.url.split('?')[0]));
    if (fs.statSync(filePath).isDirectory()) filePath = path.join(filePath, 'index.html');
    if (!filePath.startsWith(dist)) return send404(res);
    if (!fs.existsSync(filePath)) {
      // SPA fallback
      filePath = path.join(dist, 'index.html');
      if (!fs.existsSync(filePath)) return send404(res);
    }

    const ext = path.extname(filePath).toLowerCase();
    const mime = {
      '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml'
    }[ext] || 'application/octet-stream';

    res.setHeader('Content-Type', mime);
    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  } catch (e) { send404(res); }
});

server.listen(port, '127.0.0.1', () => console.log(`Serving dist on http://127.0.0.1:${port}`));

// graceful shutdown
process.on('SIGINT', () => { console.log('Shutting down'); server.close(()=>process.exit(0)); });
