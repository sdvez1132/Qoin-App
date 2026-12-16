import { createHmac, timingSafeEqual } from "crypto";
import { logger } from "./logger.js";

interface TokenPayload {
  rcAppUserId: string;
  tier: "family" | "unlimited";
  source?: "play"; // Absent on existing iOS sessions.
  iat: number;
  exp: number;
}

const SESSION_TTL_SECONDS = 60 * 60;

const SESSION_SECRET = process.env.SESSION_SECRET;

if (!SESSION_SECRET) {
  logger.error(
    "SESSION_SECRET is not set — session token signing is disabled",
  );
}

function toB64Url(data: string): string {
  return Buffer.from(data, "utf8").toString("base64url");
}

function fromB64Url(data: string): string {
  return Buffer.from(data, "base64url").toString("utf8");
}

function hmac(secret: string, data: string): string {
  return createHmac("sha256", secret).update(data, "utf8").digest("base64url");
}

export function createSessionToken(
  rcAppUserId: string,
  tier: "family" | "unlimited",
  source?: "play",
): string {
  if (!SESSION_SECRET) {
    throw new Error("SESSION_SECRET is not configured");
  }
  const now = Math.floor(Date.now() / 1000);
  const payload: TokenPayload = {
    rcAppUserId,
    tier,
    source,
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
  };
  const payloadB64 = toB64Url(JSON.stringify(payload));
  const sig = hmac(SESSION_SECRET, payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifySessionToken(token: string): TokenPayload | null {
  if (!SESSION_SECRET) return null;

  const lastDot = token.lastIndexOf(".");
  if (lastDot < 1) return null;

  const payloadB64 = token.slice(0, lastDot);
  const receivedSig = token.slice(lastDot + 1);
  const expectedSig = hmac(SESSION_SECRET, payloadB64);

  const a = Buffer.from(receivedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length) return null;
  if (!timingSafeEqual(a, b)) return null;

  let payload: unknown;
  try {
    payload = JSON.parse(fromB64Url(payloadB64));
  } catch {
    return null;
  }

  if (
    typeof payload !== "object" ||
    payload === null ||
    typeof (payload as Record<string, unknown>).rcAppUserId !== "string" ||
    typeof (payload as Record<string, unknown>).exp !== "number"
  ) {
    return null;
  }

  const typed = payload as TokenPayload;
  if (typed.tier !== "family" && typed.tier !== "unlimited") return null;
  if (typed.exp <= Math.floor(Date.now() / 1000)) return null;

  return typed;
}
