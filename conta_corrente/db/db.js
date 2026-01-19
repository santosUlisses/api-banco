const { Sequelize } = require('sequelize');

const db = new Sequelize("conta_corrente", "root", process.env.db_senha, {
    host: 'localhost',
    dialect: 'mysql',
})



module.exports = db;