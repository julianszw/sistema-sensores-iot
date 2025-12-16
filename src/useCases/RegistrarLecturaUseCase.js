const Sensor = require('../model/Sensor');
const Alerta = require('../model/Alerta');

class RegistrarLecturaUseCase {
    constructor({ sensorDAO, alertaDAO, alertaService, lecturaValidator }) {
        this.sensorDAO = sensorDAO;
        this.alertaDAO = alertaDAO;
        this.alertaService = alertaService;
        this.lecturaValidator = lecturaValidator;
    }

    ejecutar(datosLectura) {
        const validacion = this.lecturaValidator.validar(datosLectura);
        if (!validacion.valido) {
            throw new Error(validacion.errores.join('. '));
        }

        const { id, tipo, valor, timestamp } = datosLectura;

        let sensor = this.sensorDAO.buscarPorId(id);
        
        if (sensor) {
            sensor.actualizarLectura({ tipo, valor, timestamp });
        } else {
            sensor = new Sensor({ id, tipo, valor, timestamp });
        }

        this.sensorDAO.guardar(sensor);

        const mensajeAlerta = this.alertaService.evaluarAlerta(tipo, valor);

        if (mensajeAlerta) {
            const alerta = new Alerta({
                id,
                tipo,
                valor,
                timestamp,
                alerta: mensajeAlerta
            });
            this.alertaDAO.guardar(alerta);
        } else {
            this.alertaDAO.eliminar(id);
        }

        return {
            id: sensor.id,
            tipo: sensor.tipo,
            valor: sensor.valor,
            timestamp: sensor.timestamp,
            alerta: mensajeAlerta
        };
    }
}

module.exports = RegistrarLecturaUseCase;
