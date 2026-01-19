const { DataTypes, ENUM } = require('sequelize');
const db = require('../db/db');


const Movimento = db.define('movimento', {
    id_movimento: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    data_movimento: {
        type: DataTypes.DATE,
        allowNull: false
    },
    tipo_movimento: {
        type: DataTypes.ENUM("d", "c"),
        defaultValue: "d",
        allowNull: false
    },
    valor_movimento: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },

});

module.exports = Movimento;