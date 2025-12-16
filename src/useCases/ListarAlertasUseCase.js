class ListarAlertasUseCase {
    constructor({ alertaDAO }) {
        this.alertaDAO = alertaDAO;
    }

    ejecutar() {
        const alertas = this.alertaDAO.obtenerTodas();
        return alertas.map(alerta => alerta.toJSON());
    }
}

module.exports = ListarAlertasUseCase;
