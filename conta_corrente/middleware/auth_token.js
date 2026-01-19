const jwt = require('jsonwebtoken');

class Token {


    gerarToken() {
        var token = jwt.sign({ foo: 'bar' }, process.env.secret, { algorithm: "HS256", expiresIn: "100s" });
        return token;
    }



    validarToken(req, res, next) {
        const token = req.headers["authorization"]?.split(" ")[1];
        if (!token) return res.status(401).json({ error: "Token não fornecido" });

        jwt.verify(token, process.env.secret, (error, decoded) => {

            if (error) {
                if (error.name === 'TokenExpiredError') {
                    return res.status(401).json({ error: "token_expirado" });
                }
                return res.status(401).json({ error: "token_inválido" });
            };
            req.user = decoded
            next();
        });
    }


}


module.exports = new Token();