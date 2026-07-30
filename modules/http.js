const http = require("http");

const port = 8080;

const server = http.createServer((req, res) => {
  if (req.url === "/home") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<H1>Homepage</H1>");
  }

  if (req.url === "/users") {
    const users = [
      {
        name: "Johnny Matos",
        email: "Johnny@email.com",
      },
      {
        name: "Giovanna Garcia",
        email: "Gigarcia@email.com",
      },
    ];
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(users));
  }
});

server.listen(port, () => console.log(`Rodando na port: ${port}`));
