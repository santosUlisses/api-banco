const dotenv = require('dotenv');
const path = require('path')
dotenv.config({
    path: path.resolve(process.cwd(), '../.env')
});
const express = require('express');

const cors = require('cors');
const kafka = require('./kafka/consumer');


const app = express();
const rotas = require('./rotas/rotas')
const conn = require('./db/db');
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(rotas);


conn.sync({ force: false }).then(() => {
    kafka.conectar();
    kafka.subscribeTransferencia();
    kafka.receberTransferencia();
    app.listen(process.env.port, () => { console.log(`Servidor rodando na porta ${process.env.port2}`) });
}).catch((err) => {
    console.log(err);
});
