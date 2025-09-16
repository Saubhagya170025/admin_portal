const express = require('express');
const router = express.Router();



router.get('/', (req, res) => {
    // console.log("User in request:", req.user,req.path); // Debug log
    res.render('home', {
        user: req.user,
    }); // or res.send('Home route works!');
});


module.exports = router;
