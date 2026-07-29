const { Person } = require("./person");

// require("./modules/path");
// require("./modules/fs");
require("./modules/http");

const person = new Person("Giovanna");
const person2 = new Person("Johnny");

console.log(person.sayMyName());
console.log(person2.sayMyName());
