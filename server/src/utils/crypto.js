import crypto from "crypto";
import { env } from "../config/env.js";

const key = Buffer.from(env.encryptionKey, "hex");

if (key.length !== 32) {
  throw new Error("ENCRYPTION_KEY must be a 64-character hex string");
}

export const encryptField = (plainText) => {
  if (plainText === undefined || plainText === null) {
    return null;
  }

  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(String(plainText), "utf8"), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return `${iv.toString("hex")}:${authTag.toString("hex")}:${encrypted.toString("hex")}`;
};

export const decryptField = (encryptedValue) => {
  if (!encryptedValue) {
    return null;
  }

  const [ivHex, authTagHex, payloadHex] = encryptedValue.split(":");
  const decipher = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(ivHex, "hex"));
  decipher.setAuthTag(Buffer.from(authTagHex, "hex"));
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(payloadHex, "hex")),
    decipher.final()
  ]);
  return decrypted.toString("utf8");
};

