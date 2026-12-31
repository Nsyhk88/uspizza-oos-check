// Runs the live OOS check on your own computer. Start it with start.bat or: node start.js
const http = require('http'), fs = require('fs'), path = require('path');
const { exec } = require('child_process');
const answer = require('./app-menu.js');
const HOSTED = !!process.env.PORT; // a host such as Render sets PORT
const PORT = process.env.PORT || 4180;
const files = { '/': ['index.html', 'text/html'], '/ingredients.js': ['ingredients.js', 'text/javascript'] };
http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://localhost');
  if (files[u.pathname]) { res.setHeader('Content-Type', files[u.pathname][1] + '; charset=utf-8'); return res.end(fs.readFileSync(path.join(__dirname, 'public', files[u.pathname][0]))); }
  if (/^\/api\/(outlets|menu|sample)$/.test(u.pathname)) return answer(req, res);
  res.statusCode = 404; res.end();
}).listen(PORT, HOSTED ? '0.0.0.0' : '127.0.0.1', () => {
  const link = `http://localhost:${PORT}`;
  console.log(`OOS check is running: ${link}\nKeep this window open while you use it. Close it to stop.`);
  if (!HOSTED && !process.env.NO_OPEN) exec(process.platform === 'win32' ? `start "" ${link}` : process.platform === 'darwin' ? `open ${link}` : `xdg-open ${link}`, () => {});
}).on('error', e => { console.log(e.code === 'EADDRINUSE' ? `Already running. Open http://localhost:${PORT}` : e.message); });
