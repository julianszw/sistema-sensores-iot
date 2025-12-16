const { TIPOS_SENSOR_VALIDOS } = require('../config/umbrales');

class LecturaValidator {
    validar(datos) {
        const errores = [];

        if (!this.validarId(datos.id)) {
            errores.push('El ID debe contener exactamente 8 caracteres alfanuméricos');
        }

        if (!this.validarTipo(datos.tipo)) {
            errores.push(`Tipos permitidos: ${TIPOS_SENSOR_VALIDOS.join(', ')}`);
        }

        if (!this.validarValor(datos.valor)) {
            errores.push('El valor debe ser un número válido');
        }

        if (!this.validarTimestamp(datos.timestamp)) {
            errores.push('El timestamp debe ser un string válido');
        }

        return {
            valido: errores.length === 0,
            errores
        };
    }

    validarId(id) {
        if (typeof id !== 'string') return false;
        const regex = /^[A-Za-z0-9]{8}$/;
        return regex.test(id);
    }

    validarTipo(tipo) {
        return TIPOS_SENSOR_VALIDOS.includes(tipo);
    }

    validarValor(valor) {
        return typeof valor === 'number' && !isNaN(valor) && isFinite(valor);
    }

    validarTimestamp(timestamp) {
        return typeof timestamp === 'string' && timestamp.length > 0;
    }
}

module.exports = LecturaValidator;
