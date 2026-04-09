import crypto from "crypto";

export const computeHash = ({ previousHash, payload }) =>
  crypto.createHash("sha256").update(`${previousHash ?? "GENESIS"}:${JSON.stringify(payload)}`).digest("hex");

