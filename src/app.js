const express = require('express');
const app = express();

app.use(express.json());

// rutas
app.use('/api/auth', require('./routes/auth'));
app.use('/api/posts', require('./routes/posts'));

module.exports = app;