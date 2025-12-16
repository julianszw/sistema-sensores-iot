const UMBRALES = {
    TEMPERATURA: {
        maximo: 35,
        mensaje: 'TEMPERATURA alta'
    },
    HUMEDAD: {
        minimo: 20,
        mensaje: 'HUMEDAD baja'
    },
    CO2: {
        maximo: 1000,
        mensaje: 'CO2 alto'
    }
};

const TIPOS_SENSOR_VALIDOS = ['TEMPERATURA', 'HUMEDAD', 'CO2'];

module.exports = {
    UMBRALES,
    TIPOS_SENSOR_VALIDOS
};
