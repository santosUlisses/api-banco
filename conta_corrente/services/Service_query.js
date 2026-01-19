const Conta_corrente = require('../models/Conta_corrente');
const Movimento = require('../models/Movimento');
const Id_empotencia = require('../models/Id_empotencia');
const AppError = require('../errors/AppError')
const Service = require('../services/Service');
const serviceKafka = require('../kafka/producer')
const sequelize = require('../db/db')
const Token = require('../middleware/auth_token');
const crypto = require('crypto');



const { Op } = require('sequelize');


class Query {
    async cadastrarConta(nome, senha, cpf) {
        const jaExiste = await this.verificarCpf(cpf);
        const numero_conta_corrente = Service.gerarConta();
        const senhaHash = await Service.gerarSenha(senha)
        if (jaExiste === false) {
            try {
                await Conta_corrente.create({ nome_conta_corrente: nome, senha: senhaHash, cpf, numero_conta_corrente, ativo: true, saldo_conta_corrente: 0 });
            } catch (error) {
                throw error;
            }

        }

    }

    async verificarCpf(cpf) {
        const verificar = !!await Conta_corrente.findOne({ where: { cpf } });
        if (verificar === true) {
            throw new AppError('conta ja cadastrada', 409, "ACCOUNT_EXISTS");
        }
        return false;
    }

    async validarLogin(login, senha) {

        const usuario = await Conta_corrente.findOne({ where: { [Op.or]: [{ cpf: login }, { numero_conta_corrente: login }] } });
        const token = Token.gerarToken();

        if (!usuario) {
            throw new AppError('Conta não encontrada', 404, "NOT FOUND");
        }
        const validarSenha = await Service.validarSenha(senha, usuario.senha);
        if (!validarSenha) {
            throw new AppError('Senha incorreta', 401, "Não autorizado");
        }
        return { usuario, token: token };

    }

    async verificarSaldo(valor_movimento, id_conta_corrente) {

        const saldo = parseFloat((await Conta_corrente.findOne({ attributes: ['saldo_conta_corrente'] }, { where: { id: id_conta_corrente } })).get({ plain: true }).saldo_conta_corrente);
        if (saldo < valor_movimento) {
            throw Error('Saldo insuficiente');
        }

        return saldo;

    }

    async verificarTransferencia(numero_conta_corrente) {
        try {
            const dados = (await Conta_corrente.findOne({ where: { numero_conta_corrente: numero_conta_corrente } })).get({ plain: true });
            if (dados) {
                return {
                    id: dados.id_conta_corrente,
                    nome: dados.nome_conta_corrente,
                    cpf: dados.cpf,
                    numero_conta_corrente: dados.numero_conta_corrente,
                    saldo_conta_corrente: dados.saldo_conta_corrente,
                }
            }
        } catch (error) {
            console.log(error);
            throw new Error("conta não encontrada");

        }
    }

    async transferencia(tipo_movimento, valor_movimento, id_conta_corrente, numero_conta_corrente_destino) {
        const data = new Date();
        const t = await sequelize.transaction();
        const saldo = await this.verificarSaldo(valor_movimento, id_conta_corrente);
        console.log(id_conta_corrente)
        const novoSaldo = parseFloat(saldo) - parseFloat(valor_movimento);
        const dados = await this.verificarTransferencia(numero_conta_corrente_destino);

        try {
            const movimento = await Movimento.create({ data_movimento: data, tipo_movimento, valor_movimento, id_conta_corrente: id_conta_corrente }, { transaction: t });
            const conta_debitada = await Conta_corrente.update({ saldo_conta_corrente: novoSaldo }, { where: { id_conta_corrente }, transaction: t });
            const conta_destino = await Conta_corrente.update({ saldo_conta_corrente: parseFloat(dados.saldo_conta_corrente) + parseFloat(valor_movimento) }, { where: { id_conta_corrente: dados.id }, transaction: t })
            await t.commit();
            const transferencia = { chave_idempotencia: crypto.randomUUID(), idcontacorrente_origem: id_conta_corrente, idcontacorrente_destino: dados.id, datamovimento: data, valor: valor_movimento }
            console.log(transferencia)

            await serviceKafka.sendTransferencia(transferencia)

            return { movimento, conta_debitada, conta_destino };

        } catch (error) {

            await t.rollback();
            throw error
        }

    }

    async listUsers(req, res) {
        const users = (await Conta_corrente.findAll()).map(user => user.get({ plain: true }));
        console.log(users);
        return users
    }


}

module.exports = new Query();
