const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Servicio REST',
      version: '1.0.0',
      description: 'Documentación de la API'
    },
    servers: [
      {
        url: 'https://api-servicio-sytn.onrender.com'
      }
    ]
  },
  apis: ['./src/routes/*.js']
};

const specs = swaggerJsdoc(options);

module.exports = specs;