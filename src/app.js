require('dotenv').config();

const express = require('express');
const routes = require('./routes/expenseRoutes');
const initializeDatabase = require('./database/banco');

const app = express();

app.use(express.json());
app.use(routes);

async function startServer() {

  try {

    await initializeDatabase();

    app.listen(3000, () => {
      console.log('Servidor rodando na porta 3000');
    });

  } catch (error) {

    console.error(
      'Erro ao iniciar aplicação:',
      error
    );
  }
}

startServer();