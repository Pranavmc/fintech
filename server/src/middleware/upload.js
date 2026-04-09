import fs from "fs/promises";
import path from "path";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import crypto from "crypto";
import multer from "multer";
import { env } from "../config/env.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }
});

const s3Client =
  env.storageDriver === "s3"
    ? new S3Client({
        region: env.s3Region,
        endpoint: env.s3Endpoint || undefined,
        forcePathStyle: Boolean(env.s3Endpoint),
        credentials:
          env.s3AccessKeyId && env.s3SecretAccessKey
            ? {
                accessKeyId: env.s3AccessKeyId,
                secretAccessKey: env.s3SecretAccessKey
              }
            : undefined
      })
    : null;

export const receiptUpload = upload.single("receipt");
export const avatarUpload = upload.single("avatar");

export const persistReceipt = async (file) => {
  if (!file) {
    return { url: null, hash: null };
  }

  const safeFileName = `${Date.now()}-${file.originalname.replace(/\s+/g, "-")}`;
  const hash = crypto.createHash("sha256").update(file.buffer).digest("hex");

  if (env.storageDriver === "s3" && s3Client && env.s3Bucket) {
    await s3Client.send(
      new PutObjectCommand({
        Bucket: env.s3Bucket,
        Key: `receipts/${safeFileName}`,
        Body: file.buffer,
        ContentType: file.mimetype
      })
    );
    return { url: `s3://${env.s3Bucket}/receipts/${safeFileName}`, hash };
  }

  const uploadDir = path.resolve(process.cwd(), env.uploadDir);
  await fs.mkdir(uploadDir, { recursive: true });
  const targetPath = path.join(uploadDir, safeFileName);
  await fs.writeFile(targetPath, file.buffer);
  return { url: `/uploads/${safeFileName}`, hash };
};

export const persistAvatar = async (file) => {
  if (!file) return null;
  const safeFileName = `avatar-${Date.now()}-${file.originalname.replace(/\s+/g, "-")}`;
  const uploadDir = path.resolve(process.cwd(), env.uploadDir);
  await fs.mkdir(uploadDir, { recursive: true });
  const targetPath = path.join(uploadDir, safeFileName);
  await fs.writeFile(targetPath, file.buffer);
  return `/uploads/${safeFileName}`;
};
