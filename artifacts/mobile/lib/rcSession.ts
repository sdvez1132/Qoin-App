import { useQuery } from "@tanstack/react-query";
import { createRcSession } from "@workspace/api-client-react";
import { useRevenueCatAppUserId, useSubscription } from "./revenuecat";

const SESSION_STALE_MS = 55 * 60 * 1000;

export function useRcSession(): {
  sessionToken: string | null;
  isLoading: boolean;
} {
  const rcAppUserId = useRevenueCatAppUserId();
  const { isSubscribed } = useSubscription();

  const query = useQuery({
    queryKey: ["rcSession", rcAppUserId],
    queryFn: () => createRcSession({ rcAppUserId: rcAppUserId! }),
    enabled: !!rcAppUserId && isSubscribed,
    staleTime: SESSION_STALE_MS,
    retry: false,
    select: (data) => data.sessionToken,
  });

  return {
    sessionToken: query.data ?? null,
    isLoading: query.isLoading && !!rcAppUserId && isSubscribed,
  };
}
