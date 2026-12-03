const http = require('http');
const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');

const authController = require('./controllers/auth');
const authRoutes = require('./routes/auth');

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
    secret: 'my-secret-key',
    resave: false,
    saveUninitialized: false,
}));

app.use('/auth', authRoutes);

app.use((req, res, next) => {
    console.log('Request received');
    next();
});

app.use((req, res, next) => {
    console.log('Another Request received');
    res.send(`<h1>Hello World</h1>`);
    next();
});



//Instead of these lines below we can use EXPRESS listen
// const server = http.createServer(app);

// server.listen(3000);

app.listen(3000);