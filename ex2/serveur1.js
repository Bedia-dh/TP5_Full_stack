const http = require("http");
const fs = require("fs");
const path = require("path");
const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/" || req.url === "index.html") {
    const filePath = path.join(__dirname, "message.txt");

    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) {
        // Si erreur (fichier manquant, permissions...), renvoyer 500
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Erreur serveur : impossible de lire le fichier.");
        return;
      }

      const html = `
            <!DOCTYPE html>
            <html lang="fr">
            <head>
              <meta charset="UTF-8">
              <title>Message du serveur</title>
            </head>
            <body>
              <h1>Message du serveur</h1>
              <p>${data}</p>
              <footer>— Votre serveur Node.js</footer>
            </body>
            </html>
        `;

      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(html);
    });
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Not Found");
  }
});

server.listen(PORT, () => {
  console.log(`Serveur en écoute sur http://localhost:${PORT}`);
});
