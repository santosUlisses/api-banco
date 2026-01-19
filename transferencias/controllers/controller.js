const receberKafka = require('../kafka/consumer');

class Controller {


    async testeKafka(req, res) {
        try {
            await receberKafka.receberUsuario()

            res.status(200).json({ "mensagem": "recebeu dados" });


        } catch (error) {
            console.log(error);
        }
    }

}


module.exports = new Controller();