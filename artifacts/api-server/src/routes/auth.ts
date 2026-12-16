import { Router, type IRouter } from "express";
import { SessionRequestSchema } from "@workspace/api-zod";
import {
  listEntitlements,
  listSubscriptions,
  listCustomerActiveEntitlements,
} from "@replit/revenuecat-sdk";
import { requireApiKey } from "../middlewares/auth.js";
import {
  sessionRateLimit,
  sessionPerUserRateLimit,
} from "../middlewares/rateLimit.js";
import { createSessionToken } from "../lib/sessionToken.js";
import { getUncachableRevenueCatClient } from "../lib/revenuecat.js";
import { logger } from "../lib/logger.js";

const router: IRouter = Router();

const ALLOWED_TIERS = ["family", "unlimited"] as const;
type AllowedTier = (typeof ALLOWED_TIERS)[number];

// Must stay in sync with ENTITLEMENT_FAMILY / ENTITLEMENT_UNLIMITED
// in artifacts/mobile/lib/revenuecat.tsx. Both are verified against
// the live RC API (entl21388ec518 = "family", entl9ca6463e39 = "unlimited").
const ENTITLEMENT_FAMILY = "family";
const ENTITLEMENT_UNLIMITED = "unlimited";

const PROJECT_ID = process.env.REVENUECAT_PROJECT_ID;

if (!PROJECT_ID) {
  logger.error("REVENUECAT_PROJECT_ID is not set — session issuance will fail");
}

let entitlementIdToLookupKey: Map<string, string> | null = null;
let entitlementCacheBuiltAt = 0;
const ENTITLEMENT_CACHE_TTL_MS = 60 * 60 * 1000;

async function getEntitlementIdMap(): Promise<Map<string, string>> {
  const now = Date.now();
  if (
    entitlementIdToLookupKey &&
    now - entitlementCacheBuiltAt < ENTITLEMENT_CACHE_TTL_MS
  ) {
    return entitlementIdToLookupKey;
  }

  if (!PROJECT_ID) throw new Error("REVENUECAT_PROJECT_ID is not set");

  const client = await getUncachableRevenueCatClient();
  const result = await listEntitlements({
    client,
    path: { project_id: PROJECT_ID },
  });

  if (!result.data) {
    throw new Error("Failed to fetch entitlements from RevenueCat");
  }

  const map = new Map<string, string>();
  for (const ent of result.data.items) {
    map.set(ent.id, ent.lookup_key);
  }

  entitlementIdToLookupKey = map;
  entitlementCacheBuiltAt = now;
  return map;
}

async function fetchEntitlementTierForCustomer(
  rcAppUserId: string,
): Promise<AllowedTier | null> {
  if (!PROJECT_ID) throw new Error("REVENUECAT_PROJECT_ID is not set");

  const [client, entitlementMap] = await Promise.all([
    getUncachableRevenueCatClient(),
    getEntitlementIdMap(),
  ]);

  const result = await listCustomerActiveEntitlements({
    client,
    path: { project_id: PROJECT_ID, customer_id: rcAppUserId },
  });

  if (!result.data) {
    return null;
  }

  let hasFamily = false;
  let hasUnlimited = false;

  for (const ent of result.data.items) {
    const lookupKey = entitlementMap.get(ent.entitlement_id);
    if (lookupKey === ENTITLEMENT_UNLIMITED) hasUnlimited = true;
    else if (lookupKey === ENTITLEMENT_FAMILY) hasFamily = true;
  }

  if (hasUnlimited) return "unlimited";
  if (hasFamily) return "family";
  return null;
}

// Do not accept a customer ID or client-declared tier alone. The order must
// belong to this customer and grant the requested access in production.
async function playTier(
  customer: string,
  orders: string[],
): Promise<AllowedTier | null> {
  if (!PROJECT_ID) throw new Error("RevenueCat project not configured");
  const result = await listSubscriptions({
    client: await getUncachableRevenueCatClient(),
    path: { project_id: PROJECT_ID, customer_id: customer },
    query: { environment: "production", limit: 100 },
  });
  if (!result.data) return null;
  let family = false;
  for (const sub of result.data.items) {
    if (
      sub.store !== "play_store" ||
      sub.environment !== "production" ||
      !sub.gives_access ||
      !orders.includes(sub.store_subscription_identifier)
    )
      continue;
    for (const entitlement of sub.entitlements.items) {
      if (entitlement.lookup_key === ENTITLEMENT_UNLIMITED) return "unlimited";
      if (entitlement.lookup_key === ENTITLEMENT_FAMILY) family = true;
    }
  }
  return family ? "family" : null;
}

router.post(
  "/auth/rc-session",
  (req, res, next) => {
    if (req.body?.playOrderIds !== undefined) return next();
    return requireApiKey(req, res, next);
  },
  sessionRateLimit,
  sessionPerUserRateLimit,
  async (req, res, next) => {
    try {
      const parsed = SessionRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ message: "Invalid request body" });
        return;
      }

      const { rcAppUserId, playOrderIds } = parsed.data;

      const tier = playOrderIds
        ? await playTier(rcAppUserId, playOrderIds)
        : await fetchEntitlementTierForCustomer(rcAppUserId);

      if (!tier) {
        req.log.info({}, "Session denied — no active AI lesson entitlement");
        res.status(403).json({ message: "Active subscription required" });
        return;
      }

      const sessionToken = createSessionToken(
        rcAppUserId,
        tier,
        playOrderIds ? "play" : undefined,
      );

      req.log.info({ tier }, "Session token issued");
      res.set("Cache-Control", "no-store").json({
        sessionToken,
        tier,
        expiresInSeconds: 3600,
      });
    } catch (err) {
      next(err);
    }
  },
);

export default router;
