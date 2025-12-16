class ListarSensoresUseCase {
    constructor({ sensorDAO }) {
        this.sensorDAO = sensorDAO;
    }

    ejecutar() {
        const sensores = this.sensorDAO.obtenerTodos();
        return sensores.map(sensor => sensor.toJSON());
    }
}

module.exports = ListarSensoresUseCase;
