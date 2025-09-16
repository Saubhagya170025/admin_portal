const prisma = require('../prisma/prismaClient.cjs');
const bcrypt = require('bcrypt');
const {matchPasswordAndGenerateToken} = require('../services/authentication.cjs')



async function handleUserRegister(req, res) {
    console.log("at least I am running ha hu mai register route");
    console.log(req.body);
  const { username, email, password, isAdmin, canCreate, canRead, canUpdate, canDelete } = req.body;
    // const passwordHash = password;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
         const user = await prisma.user.create({
                data: {
                    username: username,
                    email: email,
                    passwordHash: hashedPassword, 
                    isAdmin: isAdmin ?? false,
                    permissions: {
                        create: {
                            canCreate: canCreate ?? false,
                            canRead: canRead ?? false,
                            canUpdate: canUpdate ?? false,
                            canDelete: canDelete ?? false,
                        }
                    }
                },
                include: {
                    permissions: true,
                }
            });
        
            console.log("User created:", user);
        return res.redirect("login");
    } catch (error) {
        console.error(error);
        return res.status(400).send("Registration failed");
    }
}




async function handleUserLogin(req, res) {
    console.log('i am login controller and yes i am running')
    const { email, passwordHash } = req.body;

    try {
       //the initial step when we get post request on /login route is to generate a token for the user from the email and password
 
    //    kindly dont worry about this (matchPasswordAndGenerateToken) function we will explain it later

       const token = await matchPasswordAndGenerateToken(email, passwordHash);
    //    console.log('iam getting some response from the middleware', token);     //this log is returning token
         res.cookie("token", token)
         return res.redirect("admin");
    } catch (error) {
        console.error("Error during signin:", error.message);
        return res.render("login",{
            error : "Incorrect Email or Password",
        });
    }
}

module.exports = {
    handleUserRegister,
    handleUserLogin,
};
