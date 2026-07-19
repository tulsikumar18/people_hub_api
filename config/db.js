const mysql = require('mysql2/promise');
require('dotenv').config();

// Create the connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'people_hub',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test the pool connection on startup
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log('Database connected successfully to pool.');
    connection.release();
  } catch (error) {
    console.error('Error connecting to the database:', error.message);
  }
})();

module.exports = pool;
