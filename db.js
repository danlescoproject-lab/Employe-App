// db.js

const mysql = require('mysql2/promise');
require('dotenv').config();

/*
const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || 'Danlesco@123',
  database: process.env.DB_NAME || 'empdb',
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;

pool.getConnection()
  .then(conn => {
    console.log('DB connected');
    conn.release();
  })
  .catch(err => {
    console.error('DB connection failed:', err);
  });
  */
  const pool = mysql.createPool({
   // uri: 'mysql://root:UgBfqGuYytbDstNOdhIyIezjmxlLBPyb@switchyard.proxy.rlwy.net:27167/railway',  // your full railway connection string
   uri:'mysql://root:znkZcOdzLwQEeEFrkkKoGnyXqmuQnoaQ@yamanote.proxy.rlwy.net:25167/empdb',
    waitForConnections: true,
    connectionLimit: 10,
    connectTimeout: 10000,
    ssl: { rejectUnauthorized: false }
  });
  

module.exports = pool;

pool.getConnection()
  .then(conn => {
    console.log('DB connected');
    conn.release();
  })
  .catch(err => {
    console.error('DB connection failed:', err);
  });
