const mysql = require('mysql2');
// Le decimos que busque el .env en la carpeta raíz (..)
require('dotenv').config({ path: '../.env' });

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

connection.connect((error) => {
    if (error) {
        console.error(' Error de conexión BD: ' + error);
        return;
    }
    console.log('Base de Datos conectada');
});

module.exports = connection;