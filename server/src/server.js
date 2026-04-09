import { createApp } from "./app.js";
import { connectDb } from "./config/db.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { startSlaMonitor } from "./services/slaService.js";

const start = async () => {
  await connectDb();
  const app = createApp();
  app.listen(env.port, () => {
    logger.info(`Server listening on port ${env.port}`);
  });
  startSlaMonitor();
};

start().catch((error) => {
  logger.error("Server failed to start", { message: error.message, stack: error.stack });
  process.exit(1);
});
