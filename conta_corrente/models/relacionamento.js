const Conta_corrente = require('./Conta_corrente');
const Movimento = require('./Movimento');

Conta_corrente.hasMany(Movimento, { foreignKey: 'id_conta_corrente' });
Movimento.belongsTo(Conta_corrente, { foreignKey: 'id_conta_corrente' });



module.exports = {
    Conta_corrente,
    Movimento,
}