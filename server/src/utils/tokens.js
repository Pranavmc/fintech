import crypto from "crypto";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const signAccessToken = (user) =>
  jwt.sign(
    {
      sub: user._id.toString(),
      role: user.role,
      email: user.email
    },
    env.accessSecret,
    { expiresIn: env.accessExpiresIn }
  );

export const signRefreshToken = (user, tokenId) =>
  jwt.sign(
    {
      sub: user._id.toString(),
      tokenId
    },
    env.refreshSecret,
    { expiresIn: env.refreshExpiresIn }
  );

export const verifyRefreshToken = (token) => jwt.verify(token, env.refreshSecret);

export const hashToken = (token) => crypto.createHash("sha256").update(token).digest("hex");

