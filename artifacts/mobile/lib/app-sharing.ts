import { Platform, Share } from "react-native";

export const QOIN_STORE_LINKS = {
  ios: "https://apps.apple.com/us/app/qoin-wealth/id6768855231",
  android: "https://play.google.com/store/apps/details?id=com.qoinwealth.app",
} as const;

type ShareQoinResult = "shared" | "copied" | "dismissed" | "failed";

const SHARE_MESSAGE =
  "Check out Qoin Wealth, a family app that helps kids learn about money.";

export async function shareQoin(): Promise<ShareQoinResult> {
  if (Platform.OS === "web") {
    const text = [
      SHARE_MESSAGE,
      "",
      `For iPhone: ${QOIN_STORE_LINKS.ios}`,
      `For Android: ${QOIN_STORE_LINKS.android}`,
    ].join("\n");
    const nav = typeof navigator !== "undefined" ? navigator : undefined;

    try {
      if (nav?.share) {
        await nav.share({ title: "Qoin Wealth", text });
        return "shared";
      }
      if (nav?.clipboard?.writeText) {
        await nav.clipboard.writeText(text);
        return "copied";
      }
      return "failed";
    } catch (error) {
      return error instanceof Error && error.name === "AbortError"
        ? "dismissed"
        : "failed";
    }
  }

  const storeUrl =
    Platform.OS === "ios" ? QOIN_STORE_LINKS.ios : QOIN_STORE_LINKS.android;
  const message =
    Platform.OS === "ios" ? SHARE_MESSAGE : `${SHARE_MESSAGE}\n${storeUrl}`;

  try {
    const result = await Share.share(
      Platform.OS === "ios"
        ? { title: "Qoin Wealth", message, url: storeUrl }
        : { title: "Qoin Wealth", message },
    );
    return result.action === Share.sharedAction ? "shared" : "dismissed";
  } catch {
    return "failed";
  }
}
