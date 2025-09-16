const jwt = require("jsonwebtoken")
// const secret = "$uperMan@123"

const prisma = require('../prisma/prismaClient.cjs');
const bcrypt = require('bcrypt');
// ------------------------------------------------------

function createTokenforUser(user) {
    const payload = {
        _id: user.id,
        username: user.username,
        email: user.email,
        isAdmin: user.isAdmin,
        canCreate: user.permissions?.canCreate ?? false,
        canRead: user.permissions?.canRead ?? false,
        canUpdate: user.permissions?.canUpdate ?? false,
        canDelete: user.permissions?.canDelete ?? false,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
    return token;
}


function validateToken(token) {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    return payload;
}

// ----------------------------------------------------------------

async function matchPasswordAndGenerateToken(email, password) {
    const user = await prisma.user.findUnique({
        where: { email },
        include: { permissions: true }
    });
    if (!user) throw new Error('User not found!');

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) throw new Error('Incorrect password');

    // Generate JWT token
    return createTokenforUser(user);
}


module.exports = {
    createTokenforUser,
    validateToken,
    matchPasswordAndGenerateToken,
} 