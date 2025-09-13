// backend/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

// Carrega as variáveis de ambiente do arquivo .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares essenciais
app.use(cors()); // Permite requisições de outras origens (nosso frontend)
app.use(express.json()); // Permite que o express entenda requisições com corpo em JSON

// Rota de teste inicial
app.get("/", (req, res) => {
  res.send("API do Desapegei está no ar!");
});

// Conexão com o MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("MongoDB conectado com sucesso!");
  } catch (error) {
    console.error(`Erro ao conectar ao MongoDB: ${error.message}`);
    process.exit(1); // Encerra o processo com falha
  }
};

// Inicia a conexão com o banco e, em seguida, o servidor
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta: http://localhost:${PORT}`);
  });
});
