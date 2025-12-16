const { UMBRALES } = require('../config/umbrales');

class AlertaService {
    evaluarAlerta(tipo, valor) {
        const umbral = UMBRALES[tipo];
        
        if (!umbral) {
            return null;
        }

        const superaMaximo = umbral.maximo !== undefined && valor > umbral.maximo;
        const bajoMinimo = umbral.minimo !== undefined && valor < umbral.minimo;

        if (superaMaximo || bajoMinimo) {
            return umbral.mensaje;
        }

        return null;
    }

    hayAlerta(tipo, valor) {
        return this.evaluarAlerta(tipo, valor) !== null;
    }
}

module.exports = AlertaService;
