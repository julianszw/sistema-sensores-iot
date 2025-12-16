class AlertaDAO {
    constructor() {
        this.alertas = new Map();
    }

    guardar(alerta) {
        this.alertas.set(alerta.id, alerta);
        return alerta;
    }

    buscarPorSensorId(id) {
        return this.alertas.get(id) || null;
    }

    obtenerTodas() {
        return Array.from(this.alertas.values());
    }

    eliminar(id) {
        return this.alertas.delete(id);
    }

    existe(id) {
        return this.alertas.has(id);
    }
}

module.exports = AlertaDAO;
