const errorHandler = (err, req, res, next) => {
    console.error('[Error]', err.message);

    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            errorMsg: 'JSON inválido en el cuerpo de la petición'
        });
    }

    res.status(500).json({
        errorMsg: 'Error interno del servidor'
    });
};

module.exports = errorHandler;
