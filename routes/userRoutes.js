const express = require('express');
const router = express.Router();
const {registerUser,loginUser} = require('../controllers/userControllers.js');

router.post('/' , registerUser);
router.post('/login', loginUser);//New login route

module.exports = router ;