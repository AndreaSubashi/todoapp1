import jwt from 'jsonwebtoken'

function authMiddleware (req, res, next) {
    const token = req.headers['authorization']

    if(!token) {return res.status(401).json({message: "No token provided"})}

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {return res.status(401).json({message: "Invalid token"})}
        req.userId = decoded.id//decoded is used to decode the id here const token = jwt.sign({id: user.id}, process.env.JWT_SECRET, {expiresIn: '24h'})
        next()//final step of middleware, allows continuation to the endpoint
    })
}

export default authMiddleware