const fs = require("fs");
const path = require("path");

// Criar uma pasta
// fs.mkdir(path.join(__dirname, "test"), (error) => {
//   if (error) {
//     return console.log("Erro: ", error);
//   }

//   console.log("Pasta criada com sucesso");
// });

// Criando ou sobrescrevendo um arquivo
fs.writeFile(
  path.join(__dirname, "test", "test.txt"),
  "Hello node!",
  (error) => {
    if (error) {
      console.log("Erro: ", error);
    }
    console.log("Arquivo criado com sucesso");

    // Adiciona ao arquivo
    fs.appendFile(
      path.join(__dirname, "test", "test.txt"),
      " Welcome to the project!",
      (error) => {
        if (error) {
          console.log("Erro: ", error);
        }
        console.log("Arquivo modificado com sucesso");
      }
    );

    // Lendo um arquivo
    fs.readFile(
      path.join(__dirname, "/test", "test.txt"),
      "utf-8",
      (error, data) => {
        if (error) {
          console.log("Erro: ", error);
        }
        console.log(data);
      }
    );
  }
);
