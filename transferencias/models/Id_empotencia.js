const { DataTypes, ENUM } = require('sequelize');
const db = require('../db/db');


const Id_empotencia = db.define('idempotencia', {
    chave_idempotencia: {
        type: DataTypes.STRING(37),
        allowNull: false,
        primaryKey: true,
    },
    requisicao: {
        type: DataTypes.JSON,
        allowNull: false
    },
    resultado: {
        type: DataTypes.JSON,
        allowNull: true,
        defaultValue: null
    },
    status: {
        type: DataTypes.ENUM("PROCESSANDO", "CONCLUIDO", "ERRO")
    }
});


module.exports = Id_empotencia;