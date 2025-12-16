const express = require('express');
const router = express.Router();

const lecturaRoutes = require('./lecturaRoutes');
const sensorRoutes = require('./sensorRoutes');
const alertaRoutes = require('./alertaRoutes');

router.use('/lecturas', lecturaRoutes);
router.use('/sensores', sensorRoutes);
router.use('/alertas', alertaRoutes);

module.exports = router;
