const { Router } = require("express");
const { handleUserRegister, handleUserLogin } = require('../controllers/user.cjs')
const prisma = require('../prisma/prismaClient.cjs');
const { authenticateToken } = require('../middlewares/authentication.cjs');

const router = Router();


router.get("/register", (req, res) => {
    return res.render("register")
});

router.get("/login", (req, res) => {
    return res.render("login")
});

router.get("/admin", authenticateToken, async (req, res) => {
    try {
        // include permissions if you want them
        const users = await prisma.user.findMany({
            include: { permissions: true }
        });
        // console.log('I have tried to bring some users', users)
        res.render("admin", { users })
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching users');
    }

});

// ------------------------------------deleting users--------------------

router.delete('/admin/users/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  console.log('this is the id that i want to delete',id)
  try {
    // because Permission.user has onDelete: Cascade,
    // this will also delete the permissions row automatically
    await prisma.user.delete({
      where: { id }
    });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not delete user' });
  }
});

// -------------------------------------------------------------------------------------------------
router.get('/admin/users/:id', async (req, res) => {
    console.log(req.params.id);
    id = parseInt(req.params.id);
    const user = await prisma.user.findUnique({ where: { id: id }, include: { permissions: true }, });
    res.json(user);
});


// =-----------------------------------------------------------------------// update user---------------------------

router.put('/admin/users/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const {
    username,
    email,
    password,
    isAdmin,
    canCreate,
    canRead,
    canUpdate,
    canDelete
  } = req.body;

  try {
    // build the update object for the User table
    const updateData = {
      username,
      email,
      isAdmin
    };

    if (password && password.trim() !== '') {
      const bcrypt = require('bcrypt');
      updateData.passwordHash = await bcrypt.hash(password, 10);
    }

    // 1. update the user itself
    const updatedUser = await prisma.user.update({
      where: { id },
      data: updateData
    });

    // 2. update the permissions (since it's a separate model)
    await prisma.permission.update({
      where: { userId: id },
      data: {
        canCreate,
        canRead,
        canUpdate,
        canDelete
      }
    });

    // 3. fetch everything back including permissions
    const userWithPermissions = await prisma.user.findUnique({
      where: { id },
      include: { permissions: true }
    });

    res.json(userWithPermissions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not update user' });
  }
});


// -----------------------------------------------------------------

router.get("/logout", (req, res) => {
    res.clearCookie("token").redirect("/");
});

// -----------------------------------------------

router.post("/register", handleUserRegister);
router.post("/login", handleUserLogin);

module.exports = router;