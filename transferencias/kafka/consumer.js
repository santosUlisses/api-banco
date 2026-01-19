const { Kafka } = require('kafkajs');
const Service_db = require('../services/Service_db');
const Id_empotencia = require('../models/Id_empotencia');
const sequelize = require('../db/db')

const kafka = new Kafka({
    brokers: ["localhost:9092"]
});

class receberKafka {

    constructor() {
        this.consumer = kafka.consumer({ groupId: "transferencias" });
        this.conectado = false;
    }
    async conectar() {
        if (!this.conectado) {
            await this.consumer.connect();
            this.conectado = true;
            console.log("Kafka Consumer conectado");
        }
    }

    async subscribeTransferencia() {
        await this.consumer.subscribe({ topic: "transferencia2", fromBeginning: true });

    }
    async receberTransferencia() {

        await this.consumer.run({
            eachMessage: async ({ message }) => {
                const t = await sequelize.transaction();
                const transferencia = JSON.parse(message.value.toString());
                console.log(transferencia)
                const chave = transferencia.chave_idempotencia
                try {
                    await Id_empotencia.create({
                        chave_idempotencia: chave,
                        requisicao: transferencia,
                        status: "PROCESSANDO",
                    }, { transaction: t });

                    const resultado = await Service_db.criarTransferencia(transferencia.idcontacorrente_origem, transferencia.idcontacorrente_destino, transferencia.datamovimento, transferencia.valor, { transaction: t });
                    console.log(`RESULTADOO : ${resultado}`);

                    await Id_empotencia.update({ resultado, status: "CONCLUIDO" }, { where: { chave_idempotencia: chave }, transaction: t });

                    await t.commit()

                } catch (error) {

                    if (error.name === "SequelizeUniqueConstraintError") {
                        console.log("Mensagem duplicada ignorada:", chave);
                        return;
                    }
                    console.log(`DEU ERRO AQUI : ${error}`);
                    await t.rollback()

                    throw error
                }

                console.log(`Recebi transferencia ${transferencia}`);
            }
        })
    }






}


module.exports = new receberKafka();