class SensorDAO {
    constructor() {
        this.sensores = new Map();
    }

    guardar(sensor) {
        this.sensores.set(sensor.id, sensor);
        return sensor;
    }

    buscarPorId(id) {
        return this.sensores.get(id) || null;
    }

    existe(id) {
        return this.sensores.has(id);
    }

    obtenerTodos() {
        return Array.from(this.sensores.values());
    }

    eliminar(id) {
        return this.sensores.delete(id);
    }
}

module.exports = SensorDAO;
