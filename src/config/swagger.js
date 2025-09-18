// src/config/swagger.js

const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0', // Versión de la especificación OpenAPI
    info: {
      title: 'API de Usuarios y Ciudades',
      version: '1.0.0',
      description: 'Una API simple con CRUD para usuarios y ciudades.',
    },
    servers: [
      {
        url: 'http://localhost:3000/api', // URL base de tu API
      },
    ],
  },
  // Rutas a los archivos que contienen la documentación JSDoc
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;