const express = require("express");

const app = express();

app.get("/home", (req, res) => {
  res.status(200).send("<h1>Hello World</h1>");
});

app.get("/users", (req, res) => {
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
  res.status(200).json(users);
});

const port = 8080;

app.listen(port, () => console.log(`Rodando com Express na porta ${port}`));
