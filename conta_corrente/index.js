const dotenv = require('dotenv');
const path = require('path')
dotenv.config({
    path: path.resolve(process.cwd(), '../.env')
});
const cors = require('cors');
const express = require('express');
const rota = require('./rotas/rotas')

const conn = require('./db/db');
relacionamento = require('./models/relacionamento')
const app = express();
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const serviceKafka = require('./kafka/producer');



app.use(rota);




conn.sync({ force: false }).then(() => {
    serviceKafka.conectar()
    app.listen(process.env.port, () => { console.log(`Servidor rodando na porta ${process.env.port}`) });
}).catch((err) => {
    console.log(err);
});

