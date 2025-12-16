const useCaseFactory = require('../factories/UseCaseFactory');

const listarSensores = (req, res) => {
    try {
        const listarSensoresUseCase = useCaseFactory.getListarSensoresUseCase();
        const sensores = listarSensoresUseCase.ejecutar();
        res.status(200).json(sensores);
    } catch (error) {
        res.status(500).json({
            errorMsg: 'Error al obtener sensores: ' + error.message
        });
    }
};

module.exports = {
    listarSensores
};
