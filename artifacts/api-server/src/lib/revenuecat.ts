import { createClient } from "@replit/revenuecat-sdk/client";

interface ConnectorSettings {
  access_token?: string;
  expires_at?: string;
  oauth?: {
    credentials?: {
      access_token?: string;
    };
  };
}

interface ConnectorItem {
  settings: ConnectorSettings;
}

interface ConnectorResponse {
  items?: ConnectorItem[];
}

let cachedItem: ConnectorItem | null = null;

function resolveAccessToken(item: ConnectorItem): string | undefined {
  return (
    item.settings.access_token ??
    item.settings.oauth?.credentials?.access_token
  );
}

function isCachedItemFresh(): boolean {
  if (!cachedItem) return false;
  const expiresAt = cachedItem.settings.expires_at;
  if (!expiresAt) return false;
  return new Date(expiresAt).getTime() > Date.now();
}

async function getApiKey(): Promise<string> {
  if (isCachedItemFresh() && cachedItem) {
    const token = resolveAccessToken(cachedItem);
    if (token) return token;
  }

  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  if (!hostname) throw new Error("REPLIT_CONNECTORS_HOSTNAME is not set");

  const xReplitToken = process.env.REPL_IDENTITY
    ? `repl ${process.env.REPL_IDENTITY}`
    : process.env.WEB_REPL_RENEWAL
      ? `depl ${process.env.WEB_REPL_RENEWAL}`
      : null;

  if (!xReplitToken) {
    throw new Error("X-Replit-Token not found for repl/depl");
  }

  const response = await fetch(
    `https://${hostname}/api/v2/connection?include_secrets=true&connector_names=revenuecat`,
    {
      headers: {
        Accept: "application/json",
        "X-Replit-Token": xReplitToken,
      },
    },
  );

  if (!response.ok) {
    throw new Error(
      `Connector proxy returned ${response.status} ${response.statusText}`,
    );
  }

  const body: ConnectorResponse = (await response.json()) as ConnectorResponse;
  const item = body.items?.[0];

  if (!item) {
    throw new Error("RevenueCat not connected — no items in connector response");
  }

  cachedItem = item;
  const token = resolveAccessToken(item);

  if (!token) {
    throw new Error(
      "RevenueCat not connected — access_token missing from connector response",
    );
  }

  return token;
}

export async function getUncachableRevenueCatClient() {
  const apiKey = await getApiKey();
  return createClient({
    baseUrl: "https://api.revenuecat.com/v2",
    headers: { Authorization: `Bearer ${apiKey}` },
  });
}
