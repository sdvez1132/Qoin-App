import * as Linking from "expo-linking";
import { Platform, Share } from "react-native";

import {
  buildInviteUrlForPlatform,
  type InvitePayload,
} from "@/lib/invite-core";

export {
  buildInviteToken,
  parseInviteParam,
  parseInviteToken,
} from "@/lib/invite-core";
export type { InvitePayload } from "@/lib/invite-core";

export function buildInviteUrl(payload: InvitePayload): string {
  if (Platform.OS === "web" && typeof window !== "undefined") {
    return buildInviteUrlForPlatform(payload, "web", window.location.origin);
  }
  return buildInviteUrlForPlatform(
    payload,
    "native",
    undefined,
    Linking.createURL,
  );
}

export async function shareInvite(payload: InvitePayload): Promise<"shared" | "copied" | "failed"> {
  const url = buildInviteUrl(payload);
  const message = `Join our Qoin Wealth family as ${payload.name}: ${url}`;

  if (Platform.OS === "web") {
    const nav = typeof navigator !== "undefined" ? navigator : undefined;
    try {
      if (nav?.share) {
        await nav.share({ title: "Qoin Wealth invite", text: message, url });
        return "shared";
      }
      if (nav?.clipboard?.writeText) {
        await nav.clipboard.writeText(url);
        return "copied";
      }
    } catch {
      return "failed";
    }
    return "failed";
  }

  try {
    const result = await Share.share({ message, url, title: "Qoin Wealth invite" });
    return result.action === Share.sharedAction ? "shared" : "failed";
  } catch {
    return "failed";
  }
}

export async function copyInvite(payload: InvitePayload): Promise<boolean> {
  const url = buildInviteUrl(payload);
  if (Platform.OS === "web" && typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      return false;
    }
  }
  try {
    await Share.share({ message: url });
    return true;
  } catch {
    return false;
  }
}
