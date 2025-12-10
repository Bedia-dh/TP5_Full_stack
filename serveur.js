const http = require('http');
const PORT = 3000;
const server = http.createServer((req, res) => { res.writeHead(200,
{ "Content-Type": "text/plain" });
res.end("alllooooo Node.js (avec nodemon )");
});
server.listen(PORT, () => { console.log(`Serveur en écoute sur
http://localhost:${PORT}`); });