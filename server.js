const express = require('express');
const app = express();
const path = require('path');
const session = require('express-session');
require('dotenv').config();

// 1. Configuración de Vistas (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 2. Middlewares
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// 3. Carpeta Pública (Para tu style.css)
app.use(express.static(path.join(__dirname, 'public')));

// 4. Configuración de Sesión
app.use(session({
    secret: 'secret_key_crud',
    resave: true,
    saveUninitialized: true
}));

// 5. RUTAS 
// Buscamos el archivo 'app.js' que está DENTRO de la carpeta 'routes'
const misRutas = require('./routes/app'); 
app.use('/', misRutas);

// 6. Iniciar Servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});