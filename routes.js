
const express = require('express');
const indexControllers = require('./controller/indexControllers');
const userController = require('./controller/userController');
const router = express.Router();



/* GET home page. */
router.get('/', index);
router.post('/register', register);
router.post('/login', login);


module.exports = router;
