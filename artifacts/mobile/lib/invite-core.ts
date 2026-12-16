import { Buffer } from "buffer";

export interface InvitePayload {
  name: string;
  color: string;
}

type NativeLinkBuilder = (
  path: string,
  options: { queryParams: { invite: string } },
) => string;

export function buildInviteToken(payload: InvitePayload): string {
  return Buffer.from(
    JSON.stringify({ n: payload.name, c: payload.color }),
    "utf8",
  ).toString("base64");
}

export function parseInviteToken(token: unknown): InvitePayload | null {
  if (
    typeof token !== "string" ||
    !token ||
    !/^[A-Za-z0-9+/_= -]+$/.test(token)
  ) {
    return null;
  }

  try {
    const normalizedToken = token
      .replace(/ /g, "+")
      .replace(/-/g, "+")
      .replace(/_/g, "/");
    const decoded = JSON.parse(
      Buffer.from(normalizedToken, "base64").toString("utf8"),
    );
    if (typeof decoded?.n !== "string" || typeof decoded?.c !== "string") {
      return null;
    }
    return { name: decoded.n, color: decoded.c };
  } catch {
    return null;
  }
}

export function parseInviteParam(value: unknown): InvitePayload | null {
  return typeof value === "string" ? parseInviteToken(value) : null;
}

export function buildInviteUrlForPlatform(
  payload: InvitePayload,
  platform: "web" | "native",
  webOrigin?: string,
  createNativeUrl?: NativeLinkBuilder,
): string {
  const token = buildInviteToken(payload);

  if (platform === "web") {
    if (!webOrigin) {
      throw new Error("A web origin is required to build an invite URL.");
    }
    const url = new URL("/join", webOrigin);
    url.searchParams.set("invite", token);
    return url.toString();
  }

  if (!createNativeUrl) {
    throw new Error(
      "A native link builder is required to build an invite URL.",
    );
  }
  return createNativeUrl("/join", { queryParams: { invite: token } });
}
