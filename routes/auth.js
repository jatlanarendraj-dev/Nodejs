const express = require('express');
const authController = require('../controllers/auth');
const router = express.Router();

router.get('/add-product', authController.addProduct);
router.get('/list-products', authController.getProducts);
router.get('/list-product/:id', authController.getProductById);

module.exports = router;