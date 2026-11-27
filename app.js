const http = require('http');
const express = require('express');

const app = express();

app.use((req, res, next) => {
    console.log('Request received');
    next();
});

app.use((req, res, next) => {
    console.log('Another Request received');
    res.send(`<h1>Hello World</h1>`);
    next();
});

const server = http.createServer(app);

server.listen(3000);