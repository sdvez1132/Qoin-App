import { type RequestHandler } from "express";
import { logger } from "../lib/logger.js";

const DAILY_CAP = parseInt(process.env.LESSONS_DAILY_CAP ?? "50", 10);

let callsToday = 0;
let resetDate = todayUTC();

function todayUTC(): string {
  return new Date().toISOString().slice(0, 10);
}

function checkAndIncrement(): boolean {
  const today = todayUTC();
  if (today !== resetDate) {
    logger.info({ date: resetDate, total: callsToday }, "Daily lesson cap reset");
    callsToday = 0;
    resetDate = today;
  }
  if (callsToday >= DAILY_CAP) {
    return false;
  }
  callsToday++;
  return true;
}

export const dailyCapGuard: RequestHandler = (req, res, next) => {
  if (!checkAndIncrement()) {
    req.log.warn(
      { cap: DAILY_CAP, date: resetDate },
      "Daily lesson generation cap reached",
    );
    res.status(503).json({
      message: `Daily lesson generation limit of ${DAILY_CAP} has been reached. Please try again tomorrow.`,
    });
    return;
  }
  next();
};
