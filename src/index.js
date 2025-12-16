const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log('  Sistema de Monitoreo de Sensores IoT');
    console.log('='.repeat(50));
    console.log(`  Servidor iniciado en: http://localhost:${PORT}`);
    console.log('');
    console.log('  Endpoints disponibles:');
    console.log(`    POST http://localhost:${PORT}/lecturas`);
    console.log(`    GET  http://localhost:${PORT}/sensores`);
    console.log(`    GET  http://localhost:${PORT}/alertas`);
    console.log('='.repeat(50));
});
