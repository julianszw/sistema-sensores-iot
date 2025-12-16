const useCaseFactory = require('../factories/UseCaseFactory');

const listarAlertas = (req, res) => {
    try {
        const listarAlertasUseCase = useCaseFactory.getListarAlertasUseCase();
        const alertas = listarAlertasUseCase.ejecutar();
        res.status(200).json(alertas);
    } catch (error) {
        res.status(500).json({
            errorMsg: 'Error al obtener alertas: ' + error.message
        });
    }
};

module.exports = {
    listarAlertas
};
