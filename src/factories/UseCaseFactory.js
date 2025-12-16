const RegistrarLecturaUseCase = require('../useCases/RegistrarLecturaUseCase');
const ListarSensoresUseCase = require('../useCases/ListarSensoresUseCase');
const ListarAlertasUseCase = require('../useCases/ListarAlertasUseCase');

const daoFactory = require('./DAOFactory');
const serviceFactory = require('./ServiceFactory');
const validatorFactory = require('./ValidatorFactory');

class UseCaseFactory {
    getRegistrarLecturaUseCase() {
        return new RegistrarLecturaUseCase({
            sensorDAO: daoFactory.getSensorDAO(),
            alertaDAO: daoFactory.getAlertaDAO(),
            alertaService: serviceFactory.getAlertaService(),
            lecturaValidator: validatorFactory.getLecturaValidator()
        });
    }

    getListarSensoresUseCase() {
        return new ListarSensoresUseCase({
            sensorDAO: daoFactory.getSensorDAO()
        });
    }

    getListarAlertasUseCase() {
        return new ListarAlertasUseCase({
            alertaDAO: daoFactory.getAlertaDAO()
        });
    }
}

module.exports = new UseCaseFactory();
