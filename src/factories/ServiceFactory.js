const AlertaService = require('../services/AlertaService');

class ServiceFactory {
    constructor() {
        this.alertaService = null;
    }

    getAlertaService() {
        if (!this.alertaService) {
            this.alertaService = new AlertaService();
        }
        return this.alertaService;
    }
}

module.exports = new ServiceFactory();
