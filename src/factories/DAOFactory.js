const SensorDAO = require('../daos/SensorDAO');
const AlertaDAO = require('../daos/AlertaDAO');

class DAOFactory {
    constructor() {
        this.sensorDAO = null;
        this.alertaDAO = null;
    }

    getSensorDAO() {
        if (!this.sensorDAO) {
            this.sensorDAO = new SensorDAO();
        }
        return this.sensorDAO;
    }

    getAlertaDAO() {
        if (!this.alertaDAO) {
            this.alertaDAO = new AlertaDAO();
        }
        return this.alertaDAO;
    }
}

module.exports = new DAOFactory();
