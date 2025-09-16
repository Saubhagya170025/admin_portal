const prisma = require('./prisma/prismaClient.cjs');
// --------------------------------------------------------------
const express = require('express');
const userRouter = require('./routes/user.cjs')
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const staticRoute = require("./routes/staticRoute.cjs")

const cookieParser = require('cookie-parser');

const main = async () => {

//------------------------------------------------- (Insert Data SINGLE USER)--------------------------------
//     const user = await prisma.user.create({
//         data: {
//             username: "test",
//             email: "test@gmail.com",
//             passwordHash: "test@123", // you should hash with bcrypt in real app
//             isAdmin: false,
//             permissions: {
//                 create: {
//                     canCreate: true,
//                     canRead: true,
//                     canUpdate: false,
//                     canDelete: false
//                 }
//             }
//         },
//         include: {
//             permissions: true, // so we can see permissions in the response
//         }
//     });

//     console.log("User created:", user);
// };

// -----------------------------------------------------MULTIPLE USERS--------------------------------------------

// const users = await Promise.all([
//   prisma.user.create({
//     data: {
//       username: "test21",
//       email: "te@gmail.com",
//       passwordHash: "test@123", // hash in real app
//       isAdmin: false,
//       permissions: {
//         create: {
//           canCreate: true,
//           canRead: true,
//           canUpdate: false,
//           canDelete: false,
//         },
//       },
//     },
//     include: { permissions: true },
//   }),
//   prisma.user.create({
//     data: {
//       username: "test32",
//       email: "t@gmail.com",
//       passwordHash: "test@123",
//       isAdmin: false,
//       permissions: {
//         create: {
//           canCreate: true,
//           canRead: true,
//           canUpdate: false,
//           canDelete: false,
//         },
//       },
//     },
//     include: { permissions: true },
//   }),
// ]);

//     console.log("Users created:", users);

};

// ----------------------------------------------------------------------------------------------------------------

main()
    .catch((e) => {
        console.error(e);
    })
    .finally(async () => {
        await prisma.$disconnect();
    })
// --------------------------------------------------------------------------------------------------------------

const ejs = require('ejs');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ---------------------------------------------------TEMPLATE ENGINE--------------------------

app.set('view engine', 'ejs');
app.set('views', './views');


// -------------------------------------------------MIDDLEWARES------------------------------

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use('/user', userRouter);
app.use('/',staticRoute);


// --------------------------------------------LISTENING SERVER--------------------------------------

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

