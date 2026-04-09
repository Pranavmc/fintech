import { v4 as uuidv4 } from "uuid";
import { RefreshToken } from "../models/RefreshToken.js";
import { User } from "../models/User.js";
import { hashToken, signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/tokens.js";

const refreshLifetimeMs = 7 * 24 * 60 * 60 * 1000;

export const registerUser = async ({ name, email, password, role }) => {
  const existing = await User.findOne({ email });
  if (existing) {
    const error = new Error("Email is already registered");
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await User.hashPassword(password);
  return User.create({ name, email, passwordHash, role: role ?? "Employee" });
};

export const authenticateUser = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+passwordHash");
  if (!user || !(await user.comparePassword(password))) {
    const error = new Error("Invalid credentials");
    error.statusCode = 401;
    throw error;
  }
  return user;
};

export const createSession = async (user) => {
  const tokenId = uuidv4();
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user, tokenId);

  await RefreshToken.create({
    userId: user._id,
    tokenId,
    tokenHash: hashToken(refreshToken),
    expiresAt: new Date(Date.now() + refreshLifetimeMs)
  });

  return { accessToken, refreshToken };
};

export const rotateRefreshToken = async (refreshToken) => {
  const payload = verifyRefreshToken(refreshToken);
  const existing = await RefreshToken.findOne({
    tokenId: payload.tokenId,
    tokenHash: hashToken(refreshToken),
    revokedAt: null
  });

  if (!existing || existing.expiresAt < new Date()) {
    const error = new Error("Invalid refresh token");
    error.statusCode = 401;
    throw error;
  }

  existing.revokedAt = new Date();
  await existing.save();

  const user = await User.findById(payload.sub);
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 401;
    throw error;
  }

  return createSession(user);
};

export const revokeRefreshToken = async (refreshToken) => {
  if (!refreshToken) {
    return;
  }

  try {
    const payload = verifyRefreshToken(refreshToken);
    await RefreshToken.findOneAndUpdate(
      { tokenId: payload.tokenId, tokenHash: hashToken(refreshToken) },
      { revokedAt: new Date() }
    );
  } catch {
    return;
  }
};

