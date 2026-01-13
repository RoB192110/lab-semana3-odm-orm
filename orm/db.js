require("dotenv").config();
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.PG_DB,
  process.env.PG_USER,
  process.env.PG_PASS,
  {
    host: process.env.PG_HOST,
    port: Number(process.env.PG_PORT),
    dialect: "postgres",
    logging: false,
  }
);

async function connectPG() {
  await sequelize.authenticate();
  console.log("✅ Conectado a PostgreSQL (Sequelize)");
}

module.exports = { sequelize, connectPG };
