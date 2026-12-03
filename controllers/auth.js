const fs = require("fs");
const path = require("path");

const bcrypt = require("bcryptjs");

const User = require("../models/auth");

exports.addUserData = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const userData1 = new User(name, email, password);
    const [user] = await User.findOne(email);

    if (user.length > 0) {
      return res
        .status(400)
        .json({ statusCode: 400, message: "Email already exists" });
    }
    // Hash the password before saving it
    const hashedPassword = await bcrypt.hash(password, 12);

    const userData = new User(name, email, hashedPassword);

    await userData.addUser();

    res.status(201).json({
      statusCode: 200,
      message: "User added successfully",
    });
  } catch (err) {
    next(err);
  }
};

exports.getUserData = async (req, res, next) => {
  try {
    const { email, name, password } = req.body;

    const [users] = await User.findOne(email);
    if (users.length === 0) {
      return res
        .status(401)
        .json({ statusCode: 401, message: "Invalid email" });
    }
    const userData = users[0];

    const isMatch = await bcrypt.compare(password, userData.password);

    if (!isMatch) {
      return res
        .status(401)
        .json({ statusCode: 401, message: "Invalid password" });
    }
     req.session.isLoggedIn = true;

        req.session.user = {
            email: email,
            name: name
        };
    return res
      .status(200)
      .json({ statusCode: 200, message: "Login successful" });
  } catch (err) {
    next(err);
    return res
      .status(500)
      .json({ statusCode: 500, message: "Internal Server Error" });
  }
};

exports.logout = (req, res, next) => {
    req.session.destroy((err) => {

        if (err) {
            return res.status(500).json({
                message: 'Logout failed'
            });
        }

        res.clearCookie('connect.sid');

        res.json({
            message: 'Logout successful'
        });
    });
}


exports.getProducts = (req, res, next) => {}

// exports.getProducts = (req, res, next) => {
//     fs.readFile('./data/products.json', (err, data) => {
//         if (err) {
//             next(err);
//         } else {
//             console.log('Products data:2', data.toString());
//             res.json(JSON.parse(data));
//         }
//     });
// };

// exports.getProductById = (req, res, next) => {
//     const productId = req.params.id;
//     fs.readFile('./data/products.json', (err, data) => {
//         if (err) {
//             next(err);
//         } else {
//             const products = JSON.parse(data);
//             const product = products.find(p => p.id === parseInt(productId));
//             if (product) {
//                 console.log('Product found:', product);
//                 res.json(product);
//             } else {
//                 res.status(404).json({ message: 'Product not found' });
//             }
//         }
//     });
// };

// try{

// } catch (err) {
//     return res.status(500).json({ statusCode: 500, message: "Internal Server Error" });
//     next(err);
// }
