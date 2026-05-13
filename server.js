const http = require('http');
const https = require('https');
const url = require('url');

const PORT = 3001;
const PERFECT_API = 'yce-api-01.perfectcorp.com';

const server = http.createServer((req, res) => {
  // CORS headers — allow all origins for local dev
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type, X-Api-Key');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // /proxy?path=/s2s/v1.0/file/makeup-transfer
  const parsed = url.parse(req.url, true);
  if (!parsed.pathname.startsWith('/proxy')) {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Use /proxy?path=/s2s/v1.0/...' }));
    return;
  }

  const apiPath = parsed.query.path;
  if (!apiPath) {
    res.writeHead(400);
    res.end(JSON.stringify({ error: 'Missing ?path= parameter' }));
    return;
  }

  // Forward auth header
  const authHeader = req.headers['authorization'] || req.headers['x-api-key'];

  let body = [];
  req.on('data', chunk => body.push(chunk));
  req.on('end', () => {
    const bodyData = Buffer.concat(body);
    const contentType = req.headers['content-type'] || 'application/json';

    const isMultipart = contentType && contentType.includes('multipart/form-data');
    const options = {
      hostname: PERFECT_API,
      path: apiPath,
      method: req.method,
      headers: {
        'Authorization': authHeader,
        // For multipart: keep original Content-Type with boundary intact
        // For JSON: set Content-Type and Content-Length
        ...(isMultipart
          ? { 'Content-Type': contentType, 'Transfer-Encoding': 'chunked' }
          : { 'Content-Type': contentType, 'Content-Length': bodyData.length }
        ),
      }
    };

    console.log(`→ ${req.method} https://${PERFECT_API}${apiPath}`);

    const proxyReq = https.request(options, (proxyRes) => {
      console.log(`← HTTP ${proxyRes.statusCode}`);
      res.writeHead(proxyRes.statusCode, {
        'Content-Type': proxyRes.headers['content-type'] || 'application/json',
        'Access-Control-Allow-Origin': '*',
      });
      proxyRes.pipe(res);
    });

    proxyReq.on('error', (e) => {
      console.error('Proxy error:', e.message);
      res.writeHead(502);
      res.end(JSON.stringify({ error: 'Proxy error: ' + e.message }));
    });

    if (bodyData.length > 0) proxyReq.write(bodyData);
    proxyReq.end();
  });
});

server.listen(PORT, () => {
  console.log(`✅ StyleMatch Proxy démarré sur http://localhost:${PORT}`);
  console.log(`   Usage: fetch('http://localhost:${PORT}/proxy?path=/s2s/v1.0/...')`);
  console.log(`   Appuyez Ctrl+C pour arrêter`);
});
