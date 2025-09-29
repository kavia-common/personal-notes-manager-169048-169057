const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Personal Notes Manager API',
      version: '1.0.0',
      description: 'RESTful API for managing personal notes (Ocean Professional)',
      contact: {
        name: 'Notes API',
      }
    },
    tags: [
      { name: 'Health', description: 'Service health' },
      { name: 'Notes', description: 'Manage personal notes' },
    ],
  },
  apis: ['./src/routes/*.js'], // Path to the API docs
};

const swaggerSpec = swaggerJSDoc(options);
module.exports = swaggerSpec;
