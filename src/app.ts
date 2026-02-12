import cors from "cors";
import express, { type Express } from "express";
import helmet from "helmet";
import morgan from "morgan";
import * as swaggerUi from "swagger-ui-express";

import { env } from "./config/env.js";
import { createSwaggerSpec } from "./docs/swagger.config.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { notFound } from "./middlewares/notFound.js";
import { globalRateLimiter } from "./middlewares/rateLimiter.js";
import { requestId } from "./middlewares/requestId.js";
import healthRoute from "./routes/health.route.js";
import { renderLandingPage } from "./routes/landing.page.js";

export function createApp(configureRoutes?: (app: Express) => void) {
  const app = express();

  app.disable("x-powered-by");
  app.set("trust proxy", 2);
  app.use(requestId);
  app.use(helmet());
  app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true }));

  // SSR marketing
  app.get("/", renderLandingPage);

  app.use(
    cors({
      origin: env.NODE_ENV === "development" ? true : env.APP_URL,
      credentials: true
    })
  );

  // Global protections
  app.use(globalRateLimiter);

  app.use("/health", healthRoute);

  // Allow feature routes to be registered before the 404 handler
  if (configureRoutes) configureRoutes(app);

  // API docs (dev/test only)
  if (env.NODE_ENV !== "production") {
    const swaggerSpec = createSwaggerSpec();
    const swaggerServe = swaggerUi.serve;
    const swaggerSetup = swaggerUi.setup(swaggerSpec);

    app.use("/api/docs", swaggerServe, swaggerSetup);
    app.use("/api-docs", swaggerServe, swaggerSetup); // alias for common Swagger path
  }

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
