const express = require('express');
const router = express.Router();
// Importamos la BD que está aquí al lado (en la misma carpeta routes)
const db = require('./db'); 

// --- RUTA 1: Login ---
router.get('/', (req, res) => {
    res.render('login', { error: null });
});

// --- RUTA 2: Procesar Login ---
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.render('login', { error: 'Por favor ingrese sus credenciales' });
    }

    const query = 'SELECT * FROM users WHERE (nombre = ? OR correo = ?) AND password = ?';
    
    db.query(query, [username, username, password], (error, results) => {
        if (error) {
            console.error("Error Login:", error);
            return res.render('login', { error: 'Error de conexión' });
        }

        if (results.length > 0) {
            req.session.loggedin = true;
            req.session.username = results[0].nombre;
            res.redirect('/lista');
        } else {
            res.render('login', { error: 'Credenciales incorrectas' });
        }
    });
});

// --- RUTA 3: Lista CRUD ---
router.get('/lista', (req, res) => {
    if (req.session.loggedin) {
        db.query('SELECT * FROM lista', (error, results) => {
            if (error) {
                console.error("Error lista:", error);
                return res.send("Error al obtener datos");
            }
            res.render('lista', { data: results, user: req.session.username });
        });
    } else {
        res.redirect('/');
    }
});

// --- Rutas CRUD (Agregar, Editar, Borrar) ---
router.post('/add', (req, res) => {
    const { nombre, correo } = req.body;
    db.query('INSERT INTO lista SET ?', { nombre, correo }, (error) => {
        if (error) console.error(error);
        res.redirect('/lista');
    });
});

router.post('/update', (req, res) => {
    const { id, nombre, correo } = req.body;
    db.query('UPDATE lista SET nombre = ?, correo = ? WHERE id = ?', [nombre, correo, id], (error) => {
        if (error) console.error(error);
        res.redirect('/lista');
    });
});

router.get('/delete/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM lista WHERE id = ?', [id], (error) => {
        if (error) console.error(error);
        res.redirect('/lista');
    });
});

router.get('/logout', (req, res) => {
    req.session.destroy(() => res.redirect('/'));
});

module.exports = router;