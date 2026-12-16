import { type RequestHandler } from "express";
import { logger } from "../lib/logger.js";

// Per-tier daily AI lesson limits — must stay in sync with
// TIER_AI_DAILY_LIMIT in artifacts/mobile/lib/revenuecat.tsx.
const TIER_CAP: Record<"family" | "unlimited", number> = {
  family: 1,
  unlimited: 3,
};

const childCounts = new Map<string, number>();
let resetDate = todayUTC();

function todayUTC(): string {
  return new Date().toISOString().slice(0, 10);
}

function checkAndIncrementChild(childId: string, cap: number): boolean {
  const today = todayUTC();
  if (today !== resetDate) {
    logger.info({ date: resetDate, entries: childCounts.size }, "Per-child daily cap reset");
    childCounts.clear();
    resetDate = today;
  }
  const current = childCounts.get(childId) ?? 0;
  if (current >= cap) {
    return false;
  }
  childCounts.set(childId, current + 1);
  return true;
}

export const childDailyCapGuard: RequestHandler = (req, res, next) => {
  const childId =
    typeof req.body?.childId === "string" ? req.body.childId.trim() : null;

  if (!childId) {
    next();
    return;
  }

  const tier = req.rcSession?.tier;
  const cap = tier ? TIER_CAP[tier] : TIER_CAP.family;

  if (!checkAndIncrementChild(childId, cap)) {
    req.log.warn({ childId, cap, tier }, "Per-child daily lesson cap reached");
    res.status(429).json({
      message: `This child has reached the daily lesson generation limit of ${cap}. Please try again tomorrow.`,
    });
    return;
  }

  next();
};
