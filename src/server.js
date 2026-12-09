const http = require('node:http');
const url = require('node:url');
const { exec } = require('node:child_process');

http.createServer((req, res) => {
  const host = url.parse(req.url, true).query.host;
  exec('ping -c 1 ' + host, (err, stdout) => res.end(stdout));   // command injection
}).listen(3000);
