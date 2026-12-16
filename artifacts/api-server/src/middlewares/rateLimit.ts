import rateLimit from "express-rate-limit";

export const generateRateLimit = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({
      message: "Too many lesson generation requests. Please wait before trying again.",
    });
  },
});

export const sessionRateLimit = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({
      message: "Too many session requests. Please wait before trying again.",
    });
  },
});

export const sessionPerUserRateLimit = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  validate: false,
  keyGenerator: (req) => {
    const body = req.body as { rcAppUserId?: unknown };
    return typeof body.rcAppUserId === "string" && body.rcAppUserId.length > 0
      ? `user:${body.rcAppUserId}`
      : req.ip ?? "unknown";
  },
  handler: (_req, res) => {
    res.status(429).json({
      message: "Too many session requests for this account. Please wait before trying again.",
    });
  },
});
