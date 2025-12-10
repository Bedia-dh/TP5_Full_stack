const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.argv[2] || 4000;

const server = http.createServer((req, res) => {
  const filePath = path.join(__dirname, "index.html");

  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Erreur serveur : impossible de lire le fichier HTML.");
      return;
    }
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Serveur HTML démarré sur le port ${PORT}`);
});
