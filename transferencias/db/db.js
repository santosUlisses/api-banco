const { Sequelize } = require('sequelize');


const db = new Sequelize('transferencias', 'root', process.env.db_senha, { host: "localhost", dialect: "mysql" });

module.exports = db;