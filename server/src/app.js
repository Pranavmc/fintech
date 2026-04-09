import express from "express";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
import { applySecurityMiddleware } from "./config/security.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import auditRoutes from "./routes/auditRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import complianceRoutes from "./routes/complianceRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import expenseRoutes from "./routes/expenseRoutes.js";
import policyRoutes from "./routes/policyRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import forecastRoutes from "./routes/forecastRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const createApp = () => {
  const app = express();
  applySecurityMiddleware(app);
  app.use(morgan("combined"));

  app.use("/uploads", express.static(path.resolve(__dirname, "../uploads")));
  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.use("/api/auth", authRoutes);
  app.use("/api/expenses", expenseRoutes);
  app.use("/api/policies", policyRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/chat", chatRoutes);
  app.use("/api/forecast", forecastRoutes);
  app.use("/api/audit", auditRoutes);
  app.use("/api/compliance", complianceRoutes);
  app.use("/api/dashboard", dashboardRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
};
