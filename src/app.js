const express = require('express');
const app = express();

app.use(express.json());

// rutas
app.use('/api/auth', require('./routes/auth'));
app.use('/api/posts', require('./routes/posts'));

module.exports = app;

const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./docs/swagger');

const app = express();

app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/posts', require('./routes/posts'));

module.exports = app;