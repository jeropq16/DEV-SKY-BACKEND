// backend/server.js
// Archivo principal del backend. Configura el servidor Express, middlewares y rutas.

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

// Importamos las rutas
const authRoutes = require('./routes/auth');
const tareasRoutes = require('./routes/tareas');

// Crear un router para usuarios y exponer el endpoint de técnicos
const usuariosRouter = express.Router();
const db = require('./db');
usuariosRouter.get('/tecnicos', (req, res) => {
  db.query('SELECT id, nombre_usuario FROM usuarios WHERE rol = "tecnico"', (err, results) => {
    if (err) {
      console.error('Error al obtener técnicos:', err);
      return res.status(500).json({ success: false, message: 'Error en el servidor' });
    }
    res.json({ success: true, tecnicos: results });
  });
});

const app = express();
const PORT = 3000; // Puedes cambiar el puerto si lo necesitas

// Middlewares
app.use(cors()); // Permite peticiones desde el frontend
app.use(bodyParser.json()); // Permite leer JSON en las peticiones

// Rutas principales
app.use('/api/auth', authRoutes); // Rutas de autenticación
app.use('/api/tareas', tareasRoutes); // Rutas de tareas
app.use('/api/usuarios', usuariosRouter); // Rutas de usuarios (técnicos)

// Ruta de prueba para saber si el servidor está funcionando
app.get('/', (req, res) => {
  res.send('Servidor de GMA funcionando');
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
