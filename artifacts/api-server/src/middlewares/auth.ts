import { type RequestHandler } from "express";
import { logger } from "../lib/logger.js";

const API_KEY = process.env.LESSONS_API_KEY;

if (!API_KEY) {
  logger.error("LESSONS_API_KEY is not set — all requests to the generate endpoint will be rejected");
}

export const requireApiKey: RequestHandler = (req, res, next) => {
  if (!API_KEY) {
    req.log.warn({ ip: req.ip }, "Rejected request: LESSONS_API_KEY is not configured");
    res.status(503).json({ message: "Service not configured" });
    return;
  }

  const header = req.headers["authorization"] ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  if (!token || token !== API_KEY) {
    req.log.warn({ ip: req.ip }, "Rejected request: invalid or missing API key");
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  next();
};
