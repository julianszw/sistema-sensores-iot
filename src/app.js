const express = require('express');
const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensaje: 'Sistema de Monitoreo de Sensores IoT',
        estado: 'activo',
        endpoints: {
            'POST /lecturas': 'Registrar lectura de sensor',
            'GET /sensores': 'Listar todos los sensores',
            'GET /alertas': 'Listar alertas activas'
        }
    });
});

app.use(routes);

app.use(errorHandler);

app.use((req, res) => {
    res.status(404).json({
        errorMsg: `Ruta no encontrada: ${req.method} ${req.path}`
    });
});

module.exports = app;
