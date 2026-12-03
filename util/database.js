const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    database: 'node_learning',
    password: 'N@ri123456', // Replace with your actual password
});

module.exports = pool;