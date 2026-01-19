const bcrypt = require('bcrypt');
const serviceKafka = require('../kafka/producer')

class Service {
    gerarConta() {
        return Math.floor(Math.random() * (1999900000 - 1000000000) + 1000000000);
    }

    async gerarSenha(senha) {
        const salt = await bcrypt.genSalt(10);
        const senhaHash = await bcrypt.hash(senha, salt)
        return senhaHash;
    }
    async validarSenha(senha, senhaHash) {
        return await bcrypt.compare(senha, senhaHash);
    }


}

module.exports = new Service();