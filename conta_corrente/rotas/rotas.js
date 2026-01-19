const rota = require('express').Router();
const Controller = require('../controller/Controller');
const Token = require('../middleware/auth_token');





rota.post("/cadastrar", Controller.cadastrar);
rota.post("/login", Controller.login);
rota.post("/transferir", Token.validarToken, Controller.transferir);




module.exports = rota;