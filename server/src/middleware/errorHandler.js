import { logger } from "../config/logger.js";

export const notFoundHandler = (_req, res) => {
  res.status(404).json({ message: "Route not found" });
};

export const errorHandler = (error, _req, res, _next) => {
  logger.error(error.message, { stack: error.stack });
  res.status(error.statusCode ?? 500).json({ message: error.message ?? "Internal server error" });
};

