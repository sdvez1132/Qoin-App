import { useQuery } from "@tanstack/react-query";
import { createRcSession } from "@workspace/api-client-react";
import { Platform } from "react-native";
import Purchases from "react-native-purchases";
import { useRevenueCatAppUserId, useSubscription } from "./revenuecat";

const SESSION_STALE_MS = 55 * 60 * 1000;

async function requestSession(rcAppUserId: string) {
  if (Platform.OS !== "android") return createRcSession({ rcAppUserId });
  const info = await Purchases.getCustomerInfo();
  if (info.originalAppUserId !== rcAppUserId)
    throw new Error("Subscription account changed");
  const playOrderIds = Object.values(info.subscriptionsByProductIdentifier)
    .filter(
      (sub) => sub.isActive && sub.store === "PLAY_STORE" && !sub.isSandbox,
    )
    .flatMap((sub) => (sub.storeTransactionId ? [sub.storeTransactionId] : []));
  if (!playOrderIds.length)
    throw new Error("No active Google Play order available");
  return createRcSession({ rcAppUserId, playOrderIds });
}

export function useRcSession() {
  const rcAppUserId = useRevenueCatAppUserId();
  const { isSubscribed, tier } = useSubscription();
  const enabled = !!rcAppUserId && isSubscribed;
  const query = useQuery({
    queryKey: ["rcSession", rcAppUserId, tier],
    queryFn: () => requestSession(rcAppUserId!),
    enabled,
    staleTime: SESSION_STALE_MS,
    refetchInterval: SESSION_STALE_MS,
    retry: false,
    select: (data) => data.sessionToken,
  });

  return {
    sessionToken: enabled && !query.isError ? (query.data ?? null) : null,
    isLoading: enabled && query.isFetching,
    retrySession: query.refetch,
  };
}
