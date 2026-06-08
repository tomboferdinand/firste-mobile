import { Sequelize } from "sequelize";
import mysql from "mysql2/promise";

/* CONFIG DIRECTE */
const DB_NAME = "audit_vente_db";
const DB_USER = "Ferd";
const DB_PASS = "!@#$%7812Ferd";
const DB_HOST = "127.0.0.1";
const DB_PORT = 3306;

/* créer la base si elle n'existe pas */
export const createDatabaseIfNotExists = async () => {
  const connection = await mysql.createConnection({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASS,
    port: DB_PORT,
  });

  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
  await connection.end();
};

/* connexion sequelize */
export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: "mysql",
  logging: false,
});