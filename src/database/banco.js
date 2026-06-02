const mysql = require('mysql2/promise');
const sequelize = require('./connection');

async function initializeDatabase() {

  const connection =
    await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD
    });

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`
  );

  await connection.end();

  await sequelize.authenticate();

  console.log('Banco conectado!');

  await sequelize.sync();

  console.log(
    'Banco e tabelas verificados com sucesso.'
  );
}

module.exports = initializeDatabase;