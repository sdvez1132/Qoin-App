import { type RequestHandler } from "express";
import { verifySessionToken } from "../lib/sessionToken.js";

declare global {
  namespace Express {
    interface Request {
      rcSession?: { rcAppUserId: string; tier: "family" | "unlimited" };
    }
  }
}

export const sessionGuard: RequestHandler = (req, res, next) => {
  const token =
    typeof req.body?.sessionToken === "string"
      ? (req.body.sessionToken as string)
      : null;

  if (!token) {
    req.log.warn({ ip: req.ip }, "Rejected: missing session token");
    res.status(403).json({ message: "Valid session token required" });
    return;
  }

  const payload = verifySessionToken(token);

  if (!payload) {
    req.log.warn({ ip: req.ip }, "Rejected: invalid or expired session token");
    res.status(403).json({ message: "Session token invalid or expired" });
    return;
  }

  req.rcSession = { rcAppUserId: payload.rcAppUserId, tier: payload.tier };
  next();
};
