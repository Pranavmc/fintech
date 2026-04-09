import fs from "fs";
import path from "path";
import dotenv from "dotenv";

const cwdEnvPath = path.resolve(process.cwd(), ".env");
const fallbackEnvPath = path.resolve(process.cwd(), ".env.example");

if (fs.existsSync(cwdEnvPath)) {
  dotenv.config({ path: cwdEnvPath });
} else if (process.env.NODE_ENV !== "production" && fs.existsSync(fallbackEnvPath)) {
  dotenv.config({ path: fallbackEnvPath });
} else {
  dotenv.config();
}

const required = [
  "MONGO_URI",
  "JWT_ACCESS_SECRET",
  "JWT_REFRESH_SECRET",
  "ENCRYPTION_KEY",
  "CLIENT_URL",
  "FRAUD_SERVICE_URL"
];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing environment variable: ${key}`);
  }
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 4000),
  mongoUri: process.env.MONGO_URI,
  clientUrl: process.env.CLIENT_URL,
  accessSecret: process.env.JWT_ACCESS_SECRET,
  refreshSecret: process.env.JWT_REFRESH_SECRET,
  accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN ?? "15m",
  refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? "7d",
  refreshCookieName: process.env.JWT_REFRESH_COOKIE_NAME ?? "secure_fintech_refresh",
  encryptionKey: process.env.ENCRYPTION_KEY,
  fraudServiceUrl: process.env.FRAUD_SERVICE_URL,
  uploadDir: process.env.UPLOAD_DIR ?? "uploads",
  storageDriver: process.env.STORAGE_DRIVER ?? "local",
  s3Bucket: process.env.S3_BUCKET,
  s3Region: process.env.S3_REGION,
  s3Endpoint: process.env.S3_ENDPOINT,
  s3AccessKeyId: process.env.S3_ACCESS_KEY_ID,
  s3SecretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
  managerApprovalLimit: Number(process.env.MANAGER_APPROVAL_LIMIT ?? 5000),
  adminApprovalLimit: Number(process.env.ADMIN_APPROVAL_LIMIT ?? 20000),
  logLevel: process.env.LOG_LEVEL ?? "info",
  slackWebhookUrl: process.env.SLACK_WEBHOOK_URL,
  emailFrom: process.env.EMAIL_FROM,
  emailHost: process.env.EMAIL_HOST,
  emailUser: process.env.EMAIL_USER,
  emailPass: process.env.EMAIL_PASS,
  slaEnabled: process.env.SLA_ENABLED === "true",
  slaManagerHours: Number(process.env.SLA_MANAGER_HOURS ?? 24),
  slaAdminHours: Number(process.env.SLA_ADMIN_HOURS ?? 48),
  slaAutoApproveHours: Number(process.env.SLA_AUTO_APPROVE_HOURS ?? 72),
  slaAutoApproveRisk: Number(process.env.SLA_AUTO_APPROVE_RISK ?? 25),
  receiptBlockDuplicates: process.env.RECEIPT_BLOCK_DUPLICATES === "true"
};
