const useCaseFactory = require('../factories/UseCaseFactory');

const registrarLectura = (req, res) => {
    try {
        const datosLectura = req.body;
        const registrarLecturaUseCase = useCaseFactory.getRegistrarLecturaUseCase();
        const resultado = registrarLecturaUseCase.ejecutar(datosLectura);
        res.status(200).json(resultado);
    } catch (error) {
        res.status(400).json({
            errorMsg: error.message
        });
    }
};

module.exports = {
    registrarLectura
};
