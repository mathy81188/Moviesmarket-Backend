import { __dirname } from "./utils.js";
import swaggerJSDoc from "swagger-jsdoc";
import path from "path";

// path.join para forzar a Node a armar la ruta absoluta limpia
const absolutePath = path.join(__dirname, "..", "docs", "*.yaml");

// conversion de contrabarras "\" de Windows en barras normales "/"
const swaggerCompatiblePath = absolutePath.replace(/\\/g, "/");

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API del Ecommerce",
      description: "Series Y Peliculas",
    },
  },
  // Le pasamos la ruta 100% limpia y masticada con las barras correctas
  apis: [swaggerCompatiblePath],
};

export const specs = swaggerJSDoc(swaggerOptions);