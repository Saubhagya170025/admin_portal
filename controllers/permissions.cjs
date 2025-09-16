//here we will write the functions to view the users, update and delete them
const prisma = require('../prisma/prismaClient.cjs');

async function readUsers(req, res){
    try {
    // include permissions if you want them
    const users = await prisma.user.findMany({
      include: { permissions: true }
    });
    return users;
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching users');
  }
}


module.exports = {
    readUsers,
}