const { decode } = require("jsonwebtoken");
const {validateToken,} = require("../services/authentication.cjs")

function authenticateToken(req, res, next) {
    const token = req.cookies.token || req.headers['authorization'];
    if (!token) {
        return res.redirect('/user/login');
    }

    try {
        const decoded = validateToken(token)
        req.user = decoded;
        res.locals.user = decoded;
        console.log('Mddleware is running fine')
        // console.log('I am sending the current logged in user to the locals', decoded)
        next();
    } catch (err) {
        console.log('error in the middleware')
        res.locals.user = null;
        return res.redirect('/user/login');
    }
}

module.exports = {
    authenticateToken,
};
