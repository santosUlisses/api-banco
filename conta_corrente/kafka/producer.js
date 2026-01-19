const { Kafka } = require('kafkajs');
const sequelize = require('../db/db');

const kafka = new Kafka({

    brokers: ["localhost:9092"]
});

class serviceKafka {

    constructor() {
        this.producer = kafka.producer();
        this.conectado = false;
    }
    async conectar() {
        if (!this.conectado) {
            await this.producer.connect();
            this.conectado = true;
            console.log("Kafka Producer conectado");

        }
    }

    async sendTransferencia(dados) {
        await this.conectar()
        await this.producer.send({
            topic: "transferencia2",
            messages: [{
                key: dados.chave_idempotencia,
                value: JSON.stringify(dados)
            }]
        });
    }



}

module.exports = new serviceKafka;