import Constants from "expo-constants";
import React, { createContext, useContext } from "react";
import { Platform } from "react-native";
import Purchases from "react-native-purchases";
import { useMutation, useQuery } from "@tanstack/react-query";

const REVENUECAT_TEST_API_KEY =
  process.env.EXPO_PUBLIC_REVENUECAT_TEST_API_KEY;
const REVENUECAT_IOS_API_KEY = process.env.EXPO_PUBLIC_REVENUECAT_IOS_API_KEY;
const REVENUECAT_ANDROID_API_KEY =
  process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY;

export type Tier = "free" | "family" | "unlimited";

// Entitlement lookup keys — must match RC entitlement lookup_key field exactly.
// Checked via RC API: entl21388ec518 = "family", entl9ca6463e39 = "unlimited"
export const ENTITLEMENT_FAMILY = "family";
export const ENTITLEMENT_UNLIMITED = "unlimited";

// Package lookup keys — must match RC package lookup_key field (package.identifier in SDK).
// Checked via RC API: pkgeebcd4e9fc6 = "$rc_monthly_family", pkge8f8e19d6a7 = "$rc_monthly_unlimited"
// Note: the product store identifiers are "com.qoinwealth.app.family_monthly" / "com.qoinwealth.app.unlimited_monthly"
// — a different field. Package lookup keys use the $rc_monthly_* prefix.
export const PACKAGE_FAMILY = "$rc_monthly_family";
export const PACKAGE_UNLIMITED = "$rc_monthly_unlimited";

export const TIER_CHILD_LIMIT: Record<Tier, number> = {
  free: 1,
  family: 3,
  unlimited: Infinity,
};

export const TIER_AI_DAILY_LIMIT: Record<Tier, number> = {
  free: 0,
  family: 1,
  unlimited: 3,
};

export const TIER_LABEL: Record<Tier, string> = {
  free: "Free",
  family: "Family",
  unlimited: "Unlimited",
};

function getRevenueCatApiKey(): string {
  // "storeClient" = running inside Expo Go. Standalone builds (TestFlight,
  // App Store, device) are NOT "storeClient" — they get the production key.
  const needsTestKey =
    __DEV__ ||
    Platform.OS === "web" ||
    Constants.executionEnvironment === "storeClient";

  if (needsTestKey) {
    if (!REVENUECAT_TEST_API_KEY) {
      throw new Error(
        "EXPO_PUBLIC_REVENUECAT_TEST_API_KEY is not set. " +
          "Add it as an EAS secret or environment variable for dev/preview builds.",
      );
    }
    return REVENUECAT_TEST_API_KEY;
  }

  if (Platform.OS === "ios") {
    if (!REVENUECAT_IOS_API_KEY) {
      throw new Error(
        "EXPO_PUBLIC_REVENUECAT_IOS_API_KEY is not set. " +
          "Add it as an EAS secret for production iOS builds.",
      );
    }
    return REVENUECAT_IOS_API_KEY;
  }

  if (Platform.OS === "android") {
    if (!REVENUECAT_ANDROID_API_KEY) {
      throw new Error(
        "EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY is not set. " +
          "Add it as an EAS secret for production Android builds.",
      );
    }
    return REVENUECAT_ANDROID_API_KEY;
  }

  // Unreachable in practice (web is handled above), but satisfies the type.
  throw new Error("RevenueCat API key could not be determined for this platform.");
}

// Tracks whether RC was successfully configured at startup.
// Used by useSubscriptionContext to surface an immediate error state
// if initializeRevenueCat() was never called or threw.
let rcInitialized = false;

export function initializeRevenueCat() {
  const apiKey = getRevenueCatApiKey();
  console.log("[RC] Initializing", {
    platform: Platform.OS,
    executionEnv: Constants.executionEnvironment,
    isDev: __DEV__,
  });
  Purchases.setLogLevel(
    __DEV__ ? Purchases.LOG_LEVEL.DEBUG : Purchases.LOG_LEVEL.INFO,
  );
  Purchases.configure({ apiKey });
  rcInitialized = true;
  console.log("[RC] Initialized successfully");
}

function useSubscriptionContext() {
  const customerInfoQuery = useQuery({
    queryKey: ["revenuecat", "customer-info"],
    queryFn: async () => {
      console.log("[RC] Fetching customer info");
      const info = await Purchases.getCustomerInfo();
      console.log("[RC] Customer info received", {
        userId: info.originalAppUserId,
        activeEntitlements: Object.keys(info.entitlements.active),
      });
      return info;
    },
    staleTime: 60 * 1000,
    enabled: Platform.OS !== "web",
  });

  const offeringsQuery = useQuery({
    queryKey: ["revenuecat", "offerings"],
    queryFn: async () => {
      console.log("[RC] Fetching offerings");
      const offerings = await Purchases.getOfferings();
      console.log("[RC] Offerings received", {
        hasCurrentOffering: !!offerings.current,
        packageCount: offerings.current?.availablePackages.length ?? 0,
        packageIds:
          offerings.current?.availablePackages.map((p) => p.identifier) ?? [],
      });
      return offerings;
    },
    staleTime: 300 * 1000,
    enabled: Platform.OS !== "web",
    retry: 3,
    retryDelay: (attempt) => Math.min(3000 * (attempt + 1), 12000),
  });

  const purchaseMutation = useMutation({
    mutationFn: async (packageToPurchase: any) => {
      console.log("[RC] purchasePackage starting", {
        packageId: packageToPurchase?.identifier ?? null,
        priceString: packageToPurchase?.product?.priceString ?? null,
      });
      const { customerInfo } =
        await Purchases.purchasePackage(packageToPurchase);
      console.log("[RC] purchasePackage succeeded", {
        userId: customerInfo.originalAppUserId,
        activeEntitlements: Object.keys(customerInfo.entitlements.active),
      });
      return customerInfo;
    },
    onSuccess: () => {
      console.log("[RC] Refetching customer info after purchase");
      customerInfoQuery.refetch();
    },
    onError: (error: any) => {
      console.log("[RC] purchasePackage error", {
        userCancelled: error?.userCancelled ?? false,
        code: error?.code ?? null,
        message: error?.message ?? null,
      });
    },
  });

  const restoreMutation = useMutation({
    mutationFn: async () => {
      console.log("[RC] restorePurchases starting");
      const customerInfo = await Purchases.restorePurchases();
      console.log("[RC] restorePurchases succeeded", {
        activeEntitlements: Object.keys(customerInfo.entitlements.active),
      });
      return customerInfo;
    },
    onSuccess: () => {
      console.log("[RC] Refetching customer info after restore");
      customerInfoQuery.refetch();
    },
    onError: (error: any) => {
      console.log("[RC] restorePurchases error", {
        message: error?.message ?? null,
      });
    },
  });

  const activeEntitlements =
    customerInfoQuery.data?.entitlements.active ?? {};

  const hasUnlimited = ENTITLEMENT_UNLIMITED in activeEntitlements;
  const hasFamily = ENTITLEMENT_FAMILY in activeEntitlements;

  const tier: Tier = hasUnlimited ? "unlimited" : hasFamily ? "family" : "free";

  const isSubscribed = tier !== "free";

  const familyPackage = offeringsQuery.data?.current?.availablePackages.find(
    (p) => p.identifier === PACKAGE_FAMILY,
  );
  const unlimitedPackage =
    offeringsQuery.data?.current?.availablePackages.find(
      (p) => p.identifier === PACKAGE_UNLIMITED,
    );

  // isLoading is true only during the initial offerings fetch (no cached data yet).
  // Customer info loading is intentionally excluded so a slow customer-info fetch
  // does not permanently disable the purchase buttons once offerings are ready.
  const isLoading = rcInitialized && offeringsQuery.isLoading;

  return {
    customerInfo: customerInfoQuery.data,
    offerings: offeringsQuery.data,
    tier,
    isSubscribed,
    isLoading,
    isOfferingsError: !rcInitialized || offeringsQuery.isError,
    refetchOfferings: offeringsQuery.refetch,
    purchase: purchaseMutation.mutateAsync,
    restore: restoreMutation.mutateAsync,
    isPurchasing: purchaseMutation.isPending,
    isRestoring: restoreMutation.isPending,
    purchaseError: purchaseMutation.error,
    refetchCustomerInfo: customerInfoQuery.refetch,
    familyPackage,
    unlimitedPackage,
  };
}

type SubscriptionContextValue = ReturnType<typeof useSubscriptionContext>;
const Context = createContext<SubscriptionContextValue | null>(null);

export function SubscriptionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const value = useSubscriptionContext();
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useSubscription() {
  const ctx = useContext(Context);
  if (!ctx) {
    throw new Error("useSubscription must be used within a SubscriptionProvider");
  }
  return ctx;
}

export function useRevenueCatAppUserId(): string | null {
  const ctx = useContext(Context);
  const originalAppUserId = ctx?.customerInfo?.originalAppUserId ?? null;
  return originalAppUserId;
}
