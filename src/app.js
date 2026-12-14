import http from 'node:http';

const SAMPLE_RATES = [
  { pair: 'USD/IDR', bid: 15840, ask: 15855 },
  { pair: 'EUR/USD', bid: 1.0842, ask: 1.0845 },
  { pair: 'XAU/USD', bid: 2645.1, ask: 2645.9 },
];

/**
 * Sends a JSON response with the given status code and payload.
 * @param {http.ServerResponse} res
 * @param {number} statusCode
 * @param {unknown} payload
 */
function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload, null, 2));
}

/**
 * Creates the HTTP request handler for the MIFX quotes service.
 * @returns {http.RequestListener}
 */
export function createRequestHandler() {
  return (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');

    if (req.method === 'GET' && url.pathname === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>MIFX Quotes Service</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 680px; margin: 48px auto; padding: 0 16px; color: #111827; }
    h1 { color: #1d4ed8; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; }
    th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #e5e7eb; }
    code { background: #f3f4f6; padding: 2px 6px; border-radius: 4px; }
  </style>
</head>
<body>
  <h1>MIFX Quotes Service</h1>
  <p>Sample service for the Antigravity Workshop. Try <code>GET /api/rates</code>.</p>
  <table>
    <thead><tr><th>Pair</th><th>Bid</th><th>Ask</th></tr></thead>
    <tbody>
      ${SAMPLE_RATES.map((r) => `<tr><td>${r.pair}</td><td>${r.bid}</td><td>${r.ask}</td></tr>`).join('')}
    </tbody>
  </table>
</body>
</html>`);
      return;
    }

    if (req.method === 'GET' && url.pathname === '/api/rates') {
      sendJson(res, 200, { rates: SAMPLE_RATES });
      return;
    }

    sendJson(res, 404, { error: 'Not Found' });
  };
}

export function createApp() {
  return http.createServer(createRequestHandler());
}
