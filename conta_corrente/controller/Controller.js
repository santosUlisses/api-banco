const Service_query = require('../services/Service_query')

class Controller {

    async cadastrar(req, res) {
        const { nome, senha, cpf } = req.body;
        if (!nome || !senha || !cpf) {
            return res.status(400).json({ "error": "Algum dado não foi fornecido" });
        }
        try {
            await Service_query.cadastrarConta(nome, senha, cpf);
            res.status(200).json({ "message": "Conta criada com sucesso" });

        } catch (error) {
            console.log(error);
            res.status(400).json({ error: error.message });
        }

    }

    async login(req, res) {
        const { login, senha } = req.body;
        if (!login || !senha) {
            return res.status(400).json({ "error": "Algum dado não foi fornecido" });

        }
        try {
            const resultado = await Service_query.validarLogin(login, senha);
            console.log(resultado);
            return res.status(200).json({ resultado });

        } catch (error) {
            console.log(error);
            return res.status(500).json({ error: error.message });
        }

    }

    async transferir(req, res) {
        const { tipo_movimento, valor_movimento, id_conta_corrente, numero_conta_corrente_destino } = req.body;
        if (!tipo_movimento || !valor_movimento || !id_conta_corrente || !numero_conta_corrente_destino) {
            return res.status(400).json({ "error": "Algum dado não foi fornecido" });
        }
        try {
            await Service_query.transferencia(tipo_movimento, valor_movimento, id_conta_corrente, numero_conta_corrente_destino);
            res.status(200).json({ "message": "transferencia realizada!" });
        } catch (error) {
            console.log(error);
            return res.status(400).json({ error: error.message });
        }
    }

    async users(req, res) {
        const users = await Service_query.listUsers();
        res.status(200).json({ users });
    }


}

module.exports = new Controller();