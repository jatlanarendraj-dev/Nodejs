const fs = require('fs');
const path = require('path');

exports.addProduct = (req, res, next) => {
    res.send('<h1> Add Product Page. From Controller </h1>');
};

exports.getProducts = (req, res, next) => {
    fs.readFile('./data/products.json', (err, data) => {
        if (err) {
            next(err);
        } else {
            console.log('Products data:2', data.toString());
            res.json(JSON.parse(data));
        }
    });
};

exports.getProductById = (req, res, next) => {
    const productId = req.params.id;
    fs.readFile('./data/products.json', (err, data) => {
        if (err) {
            next(err);
        } else {
            const products = JSON.parse(data);
            const product = products.find(p => p.id === parseInt(productId));
            if (product) {
                console.log('Product found:', product);
                res.json(product);
            } else {
                res.status(404).json({ message: 'Product not found' });
            }
        }
    });
};