class Alerta {
    constructor({ id, tipo, valor, timestamp, alerta }) {
        this.id = id;
        this.tipo = tipo;
        this.valor = valor;
        this.timestamp = timestamp;
        this.alerta = alerta;
    }

    toJSON() {
        return {
            id: this.id,
            tipo: this.tipo,
            valor: this.valor,
            timestamp: this.timestamp,
            alerta: this.alerta
        };
    }
}

module.exports = Alerta;
