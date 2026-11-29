
const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

pool.on("error", (err) => {
  console.error("Unexpected database error:", err.message);
});

const connectDB = async () => {
  try {
    const client = await pool.connect();

    console.log("PostgreSQL Connected Successfully!");

    const result = await client.query("SELECT NOW()");

    console.log("Database Time:", result.rows[0].now);

    client.release();
  } catch (error) {
    console.error("Database Connection Failed:", error.message);
    throw error;
  }
};

module.exports = { pool, connectDB };
