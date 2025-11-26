const mysql = require('mysql2');

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'dbpraktikum8',
  connectionLimit: 10
});

db.getConnection((err, connection) => {
  if (err) {
    console.error("Koneksi database gagal:", err);
  } else {
    console.log("Terhubung ke database MYSQL");
    connection.release();
  }
});

module.exports = db;
