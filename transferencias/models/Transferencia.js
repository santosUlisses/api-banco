const { DataTypes } = require('sequelize');
const db = require('../db/db');


const Transferencia = db.define("transferencia", {
    idcontacorrente_origem: {
        type: DataTypes.STRING(37),
        allowNull: false
    },
    idcontacorrente_destino: {
        type: DataTypes.STRING(37),
        allowNull: false
    },
    datamovimento: {
        type: DataTypes.DATE,
        allowNull: false
    },
    valor: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    }
});


module.exports = Transferencia;