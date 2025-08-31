// backend/db.js
// Este archivo configura y exporta la conexión a la base de datos MySQL.
// Cambia los valores de host, user, password y database según tu entorno.

const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',      // Servidor de la base de datos
  user: 'root',           // Usuario de MySQL (ajusta si es diferente)
  password: 'Jeronimo11',           // Contraseña de MySQL (ajusta si tienes contraseña)
  database: 'gma',        // Nombre de la base de datos
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Exportamos el pool para usarlo en otros archivos
module.exports = pool;
