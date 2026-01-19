const { DataTypes } = require('sequelize');
const db = require('../db/db');

const Conta_corrente = db.define("conta_corrente", {
    id_conta_corrente: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    numero_conta_corrente: {
        type: DataTypes.STRING,
        allowNull: false
    },
    cpf: {
        type: DataTypes.STRING,
        allowNull: false
    },
    nome_conta_corrente: {
        type: DataTypes.STRING,
        allowNull: false
    },
    ativo: {
        type: DataTypes.BOOLEAN,
        allowNull: false
    },
    senha: {
        type: DataTypes.STRING,
        allowNull: false
    },
    saldo_conta_corrente: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },

});


module.exports = Conta_corrente;