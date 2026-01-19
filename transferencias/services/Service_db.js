const Transferencia = require('../models/Transferencia')

class Service_db {
    async criarTransferencia(origem, destino, data, valor) {
        try {

            const transferencia = await Transferencia.create({ idcontacorrente_origem: origem, idcontacorrente_destino: destino, datamovimento: data, valor: valor });
            return {
                transferenciaId: transferencia.id,
                status: "OK"
            }

        } catch (error) {
            console.log(error);
            throw error
        }
    }


}

module.exports = new Service_db();