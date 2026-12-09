const http = require('node:http');
const url = require('node:url');
const { execFile } = require('node:child_process');

http.createServer((req, res) => {
  const host = String(url.parse(req.url, true).query.host || 'localhost');
  execFile('ping', ['-c', '1', host], (err, stdout) => res.end(stdout));
}).listen(3000);
