import swaggerJSDoc from "swagger-jsdoc";
import type { OAS3Definition, Options } from "swagger-jsdoc";

import { env } from "../config/env.js";

const isProduction = env.NODE_ENV === "production";

const swaggerDefinition: OAS3Definition = {
  openapi: "3.0.0",
  info: {
    title: env.APP_NAME ?? "Inventory API",
    version: "1.0.0",
    description: "API documentation for the Inventory service."
  },
  servers: [
    {
      url: `http://localhost:${env.PORT}`,
      description: "Local dev server"
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT"
      }
    }
  }
};

const swaggerOptions: Options = {
  definition: swaggerDefinition,
  apis: ["src/routes/**/*.ts"],
  failOnErrors: isProduction
};

export const createSwaggerSpec = () => swaggerJSDoc(swaggerOptions);
