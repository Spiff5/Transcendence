//connection PostgreSQL a la DATABASE

import pkg from "pg";
import { hashPasswords } from "./hash_password";

const { Pool } = pkg;

export const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

async function initDatabase() {
  try {
    await pool.connect();
    await hashPasswords();
  } catch (err) {
  }
}

initDatabase().catch((err) => console.error('initDatabase failed', err));