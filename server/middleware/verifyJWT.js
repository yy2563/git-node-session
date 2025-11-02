const jwt = require("jsonwebtoken")

const verifyJWT = (req, res, next) => {
    console.log(" verifyJWT הופעל");

    const authHeader = req.headers.authorization || req.headers.Authorization
    if (!authHeader?.startsWith('Bearer '))
        return res.status(401).json({ message: 'Unauthorized: No token provided' });
    const token = authHeader.split(' ')[1]
    jwt.verify(token,
        process.env.TOKEN_SECRET,
        (err, decoded) => {
            if (err) {
                console.log(" טוקן לא תקף:", err.message);
                return res.status(403).json({ message: 'Invalid token' });
            }
            req.user = decoded
            console.log(" decoded user:", req.user);

            next()
        }
    )
}

module.exports = verifyJWT