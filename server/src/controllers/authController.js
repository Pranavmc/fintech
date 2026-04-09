import { env } from "../config/env.js";
import { issueCsrfToken } from "../config/security.js";
import { appendAuditLog } from "../services/auditService.js";
import {
  authenticateUser,
  createSession,
  registerUser,
  revokeRefreshToken,
  rotateRefreshToken
} from "../services/authService.js";

const setAuthCookies = (res, refreshToken) => {
  res.cookie(env.refreshCookieName, refreshToken, {
    httpOnly: true,
    secure: env.nodeEnv === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  const csrfToken = issueCsrfToken();
  res.cookie("csrf_token", csrfToken, {
    httpOnly: false,
    secure: env.nodeEnv === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
  return csrfToken;
};

export const register = async (req, res) => {
  const user = await registerUser(req.body);
  const session = await createSession(user);
  const csrfToken = setAuthCookies(res, session.refreshToken);

  await appendAuditLog({
    userId: user._id,
    action: "AUTH_REGISTER",
    entity: "User",
    entityId: user._id.toString(),
    before: null,
    after: { email: user.email, role: user.role }
  });

  res.status(201).json({
    accessToken: session.accessToken,
    csrfToken,
    user: { id: user._id, name: user.name, email: user.email, role: user.role }
  });
};

export const login = async (req, res) => {
  const user = await authenticateUser(req.body);
  const session = await createSession(user);
  const csrfToken = setAuthCookies(res, session.refreshToken);

  await appendAuditLog({
    userId: user._id,
    action: "AUTH_LOGIN",
    entity: "User",
    entityId: user._id.toString(),
    before: null,
    after: { email: user.email }
  });

  res.json({
    accessToken: session.accessToken,
    csrfToken,
    user: { id: user._id, name: user.name, email: user.email, role: user.role }
  });
};

export const refresh = async (req, res) => {
  const refreshToken = req.cookies[env.refreshCookieName];
  const session = await rotateRefreshToken(refreshToken);
  const csrfToken = setAuthCookies(res, session.refreshToken);
  res.json({ accessToken: session.accessToken, csrfToken });
};

export const logout = async (req, res) => {
  const refreshToken = req.cookies[env.refreshCookieName];
  await revokeRefreshToken(refreshToken);
  res.clearCookie(env.refreshCookieName);
  res.clearCookie("csrf_token");
  res.status(204).send();
};

export const getCsrfToken = async (_req, res) => {
  const csrfToken = issueCsrfToken();
  res.cookie("csrf_token", csrfToken, {
    httpOnly: false,
    secure: env.nodeEnv === "production",
    sameSite: "strict"
  });
  res.json({ csrfToken });
};
