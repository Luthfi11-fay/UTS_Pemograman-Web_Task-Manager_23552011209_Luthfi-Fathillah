const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host:     process.env.DB_HOST,
  port:     process.env.DB_PORT,
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Test koneksi saat pertama kali dijalankan
pool.connect((err, client, release) => {
  if (err) {
    console.error('Gagal konek ke database:', err.message);
  } else {
    console.log(' Berhasil konek ke PostgreSQL!');
    release(); 
  }
});

module.exports = pool;
