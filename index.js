// const { Person } = require("./person");
const dotenv = require("dotenv");
const connectToDatabase = require("./src/database/connect");

dotenv.config();

connectToDatabase();

// require("./modules/path");
// require("./modules/fs");
// require("./modules/http");
// require("./modules/express");
// require("./src/database/connect");

// const person = new Person("Giovanna");
// const person2 = new Person("Johnny");

// console.log(person.sayMyName());
// console.log(person2.sayMyName());
