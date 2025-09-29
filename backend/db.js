const mysql = require('mysql2/promise'); // Use promise-based version

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root', // Replace with your credentials
  password: '',
  database: 'apartment_management',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;