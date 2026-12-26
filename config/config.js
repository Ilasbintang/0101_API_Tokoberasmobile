require("dotenv").config();

const base = {
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_DATABASE,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  dialect: process.env.DB_DIALECT || "mysql",
  timezone: process.env.DB_TZ || "+07:00",
  dialectOptions: { decimalNumbers: true },   // DECIMAL dibaca sebagai angka
  logging: false
};

module.exports = { development: base, production: base };
