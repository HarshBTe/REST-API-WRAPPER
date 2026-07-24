const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Flock Energy Legacy API",
      version: "1.0.0",
      description:
        "REST API wrapper around the Urja Operations Portal",
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Local Server",
      },
    ],
  },

  apis: [
    "./src/routes/*.js",
    "./src/controllers/*.js",
  ],
};

module.exports = swaggerJsdoc(options);