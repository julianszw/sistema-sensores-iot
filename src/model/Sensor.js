class Sensor {
    constructor({ id, tipo, valor, timestamp }) {
        this.id = id;
        this.tipo = tipo;
        this.valor = valor;
        this.timestamp = timestamp;
    }

    actualizarLectura({ tipo, valor, timestamp }) {
        this.tipo = tipo;
        this.valor = valor;
        this.timestamp = timestamp;
    }

    toJSON() {
        return {
            id: this.id,
            tipo: this.tipo,
            valor: this.valor,
            timestamp: this.timestamp
        };
    }
}

module.exports = Sensor;
