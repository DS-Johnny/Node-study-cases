const mongoose = require("mongoose");

const connectToDatabase = async () => {
  try {
    await mongoose.connect(
      // `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cursonode.ypkxv3l.mongodb.net/?appName=CursoNode`
      `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cursonode.ypkxv3l.mongodb.net/?appName=CursoNode`
    );
    console.log("Conexão ao banco de dados realizada.");
  } catch (error) {
    console.log("Ocorreu um erro ao se conectar ao banco de dados.", error);
    console.log(error.message);
  }
};

module.exports = connectToDatabase;
