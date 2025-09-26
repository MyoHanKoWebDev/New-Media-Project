const jwt = require('jsonwebtoken')

const AuthMiddleware = (req, res, next) => {

    const token = req.cookies.jwt;

    if (token) {
        jwt.verify(token, process.env.JWT_SECRET_KEY, (err, decodedValue) => {
            if (err) {
                return res.status(401).json({ error: "Token need..." })
            } else {
                next()
            }
        })
    } else {
        return res.status(400).json({ message: "Token need..." })
    }
}

module.exports = AuthMiddleware