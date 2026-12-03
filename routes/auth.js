const express = require('express');

const authController = require('../controllers/auth');
const authMiddleware = require('../middleware/auth');

const router = express.Router();



router.post('/add-user', authController.addUserData);

router.post('/login',  authController.getUserData);

router.get('/products', authMiddleware, authController.getProducts);

router.post('/logout', authController.logout);

module.exports = router;