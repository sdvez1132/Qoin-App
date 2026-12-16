import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { useColors } from "@/hooks/useColors";
import {
  TIER_AI_DAILY_LIMIT,
  TIER_CHILD_LIMIT,
  useSubscription,
  type Tier,
} from "@/lib/revenuecat";

// How long to wait before treating a still-loading offerings fetch as an error.
const OFFERINGS_TIMEOUT_MS = 25_000;

type TierConfig = {
  id: Tier;
  label: string;
  monthlyPrice: number | null;
  features: string[];
  accentColor: string;
  accentMuted: string;
  hasTrial: boolean;
};

const TIERS: TierConfig[] = [
  {
    id: "free",
    label: "Free",
    monthlyPrice: null,
    accentColor: "#6A7DB0",
    accentMuted: "#E4ECFF",
    hasTrial: false,
    features: [
      "1 child account",
      "Built-in finance lessons",
      "Task & chore tracking",
      "Savings goals",
    ],
  },
  {
    id: "family",
    label: "Family",
    monthlyPrice: 4.99,
    accentColor: "#3B82F6",
    accentMuted: "#DBEAFE",
    hasTrial: true,
    features: [
      "Up to 3 child accounts",
      "All built-in finance lessons",
      `AI-generated lessons — ${TIER_AI_DAILY_LIMIT.family}/day per child`,
      "Custom tasks & rewards",
      "Savings goals for each child",
    ],
  },
  {
    id: "unlimited",
    label: "Unlimited",
    monthlyPrice: 9.99,
    accentColor: "#7C3AED",
    accentMuted: "#EDE9FE",
    hasTrial: true,
    features: [
      "Unlimited child accounts",
      "All built-in finance lessons",
      `AI-generated lessons — ${TIER_AI_DAILY_LIMIT.unlimited}/day per child`,
      "Custom tasks & rewards",
      "Savings goals for each child",
      "Higher AI lesson limit per child",
    ],
  },
];

// ── Offerings error banner ─────────────────────────────────────────────────────

function OfferingsErrorBanner({
  onRetry,
  onContinueFree,
}: {
  onRetry: () => void;
  onContinueFree: () => void;
}) {
  const colors = useColors();
  return (
    <Card>
      <View style={{ gap: 12 }}>
        <View style={{ flexDirection: "row", gap: 10, alignItems: "flex-start" }}>
          <Feather
            name="wifi-off"
            size={18}
            color={colors.mutedForeground}
            style={{ marginTop: 1 }}
          />
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={[styles.errorBannerTitle, { color: colors.foreground }]}>
              Subscription products unavailable
            </Text>
            <Text style={[styles.errorBannerBody, { color: colors.mutedForeground }]}>
              Pricing could not be loaded. Check your internet connection and tap
              Retry, or continue with the free plan.
            </Text>
          </View>
        </View>
        <View style={{ gap: 8 }}>
          <Button label="Retry" onPress={onRetry} />
          <Button
            label="Continue with Free plan"
            variant="ghost"
            onPress={onContinueFree}
          />
        </View>
        <Text style={[styles.errorBannerSupport, { color: colors.mutedForeground }]}>
          Need help? Contact us at{" "}
          <Text
            style={{ textDecorationLine: "underline" }}
            onPress={() => Linking.openURL("mailto:hello@getqoin.com")}
          >
            hello@getqoin.com
          </Text>
        </Text>
      </View>
    </Card>
  );
}

// ── Main screen ────────────────────────────────────────────────────────────────

export default function PaywallScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const {
    tier,
    isLoading,
    isOfferingsError,
    refetchOfferings,
    purchase,
    restore,
    isPurchasing,
    isRestoring,
    familyPackage,
    unlimitedPackage,
  } = useSubscription();

  // Track which tier's button is in the "processing" state for per-button UX.
  const [purchasingTier, setPurchasingTier] = useState<
    "family" | "unlimited" | null
  >(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  // Treat a very long loading state the same as an error so the UI never hangs.
  const [loadTimedOut, setLoadTimedOut] = useState(false);
  // Track whether we have already auto-retried once on timeout.
  const autoRetriedRef = useRef(false);

  // Guard against setState calls after the screen unmounts mid-purchase.
  const mountedRef = useRef(true);
  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // ── Logging ────────────────────────────────────────────────────────────────

  useEffect(() => {
    console.log("[Paywall] Mounted");
  }, []);

  useEffect(() => {
    if (!isLoading && !isOfferingsError) {
      console.log("[Paywall] Offerings ready", {
        familyPackageId: familyPackage?.identifier ?? null,
        familyPriceString: familyPackage?.product.priceString ?? null,
        unlimitedPackageId: unlimitedPackage?.identifier ?? null,
        unlimitedPriceString: unlimitedPackage?.product.priceString ?? null,
      });
    }
    if (isOfferingsError) {
      console.log("[Paywall] Offerings error / RC not initialized");
    }
  }, [isLoading, isOfferingsError, familyPackage, unlimitedPackage]);

  // ── Timeout guard ──────────────────────────────────────────────────────────

  useEffect(() => {
    if (!isLoading) return;
    const timer = setTimeout(() => {
      console.log(
        "[Paywall] Offerings load timed out after",
        OFFERINGS_TIMEOUT_MS,
        "ms",
      );
      if (!mountedRef.current) return;
      // Auto-retry once silently before surfacing the error banner.
      if (!autoRetriedRef.current) {
        autoRetriedRef.current = true;
        console.log("[Paywall] Auto-retrying offerings fetch after timeout");
        refetchOfferings();
      } else {
        setLoadTimedOut(true);
      }
    }, OFFERINGS_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [isLoading, refetchOfferings]);

  // Reset timeout flag when offerings successfully load or user retries.
  useEffect(() => {
    if (!isLoading && !isOfferingsError) setLoadTimedOut(false);
  }, [isLoading, isOfferingsError]);

  const showOfferingsError = isOfferingsError || loadTimedOut;

  // ── Derived display values ─────────────────────────────────────────────────

  // Live prices from StoreKit. Shows "—" while loading so we never display
  // a stale hardcoded price (Apple Guideline 3.1.1 requires price accuracy).
  const tierPriceString: Record<Tier, string> = {
    free: "Free",
    family: familyPackage?.product.priceString ?? "—",
    unlimited: unlimitedPackage?.product.priceString ?? "—",
  };

  // Trial eligibility is a product configuration fact (7-day trial on both
  // paid tiers, set in App Store Connect and mirrored in TIERS[].hasTrial).
  const tierHasTrial: Record<Tier, boolean> = Object.fromEntries(
    TIERS.map((t) => [t.id, t.hasTrial]),
  ) as Record<Tier, boolean>;

  function monthlyPriceLabel(t: TierConfig): string {
    if (t.monthlyPrice === null) return "Free";
    return `${tierPriceString[t.id]}/mo`;
  }

  // ── Handlers ───────────────────────────────────────────────────────────────

  function handleRetry() {
    console.log("[Paywall] Retry tapped");
    setLoadTimedOut(false);
    autoRetriedRef.current = false;
    refetchOfferings();
  }

  function handleContinueFree() {
    router.back();
  }

  // Single-tap purchase: calls RC directly so the native StoreKit sheet
  // appears immediately. No intermediate custom confirm modal — the paywall
  // already discloses pricing and the native sheet handles final confirmation.
  async function handlePurchase(tierId: "family" | "unlimited") {
    const pkg = tierId === "family" ? familyPackage : unlimitedPackage;

    console.log("[Paywall] Purchase button tapped", {
      tierId,
      packageFound: !!pkg,
      packageId: pkg?.identifier ?? null,
      priceString: pkg?.product.priceString ?? null,
    });

    if (!pkg) {
      // Offerings loaded but our package wasn't in the list — surface error
      // immediately instead of silently failing.
      setErrorMsg(
        "Subscription product unavailable. Check your internet connection and tap Retry above.",
      );
      return;
    }

    setErrorMsg(null);
    setPurchasingTier(tierId);

    console.log("[Paywall] Purchase started", {
      packageId: pkg.identifier,
      priceString: pkg.product.priceString,
    });

    try {
      const customerInfo = await purchase(pkg);
      console.log("[Paywall] Purchase succeeded", {
        userId: customerInfo.originalAppUserId,
        activeEntitlements: Object.keys(customerInfo.entitlements.active),
      });
      if (mountedRef.current) router.back();
    } catch (e: any) {
      const userCancelled: boolean = e?.userCancelled ?? false;
      console.log("[Paywall] Purchase error", {
        userCancelled,
        code: e?.code ?? null,
        message: e?.message ?? null,
      });
      if (mountedRef.current && !userCancelled) {
        const msg: string = e?.message ?? "";
        if (
          msg.toLowerCase().includes("network") ||
          msg.toLowerCase().includes("internet")
        ) {
          setErrorMsg(
            "Purchase failed — check your internet connection and try again.",
          );
        } else if (
          msg.toLowerCase().includes("already") ||
          msg.toLowerCase().includes("owned")
        ) {
          setErrorMsg(
            "You already have an active subscription. Tap 'Restore previous purchase' below.",
          );
        } else {
          setErrorMsg(
            "Purchase could not be completed. Please try again or contact hello@getqoin.com.",
          );
        }
      }
    } finally {
      if (mountedRef.current) setPurchasingTier(null);
    }
  }

  async function handleRestore() {
    console.log("[Paywall] Restore tapped");
    setErrorMsg(null);
    try {
      const customerInfo = await restore();
      const activeKeys = Object.keys(customerInfo.entitlements.active);
      console.log("[Paywall] Restore succeeded", { activeEntitlements: activeKeys });
      if (activeKeys.length > 0) {
        router.back();
      } else {
        setErrorMsg("No previous purchases were found on this Apple ID.");
      }
    } catch (e: any) {
      console.log("[Paywall] Restore error", { message: e?.message ?? null });
      setErrorMsg(e?.message ?? "Restore failed. Please try again.");
    }
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 32,
          paddingHorizontal: 20,
          gap: 16,
          maxWidth: 600,
          width: "100%",
          alignSelf: "center",
        }}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View style={{ flex: 1 }} />
          <Text style={[styles.heading, { color: colors.foreground }]}>
            Choose your plan
          </Text>
          <Pressable
            onPress={() => router.back()}
            style={{ flex: 1, alignItems: "flex-end" }}
            hitSlop={12}
          >
            <Feather name="x" size={24} color={colors.mutedForeground} />
          </Pressable>
        </View>

        <Text
          style={[styles.sub, { color: colors.mutedForeground, textAlign: "center" }]}
        >
          Choose the plan that grows with your family.
        </Text>

        {/* Offerings error / timeout banner */}
        {showOfferingsError ? (
          <OfferingsErrorBanner
            onRetry={handleRetry}
            onContinueFree={handleContinueFree}
          />
        ) : null}

        {/* Plan cards */}
        {TIERS.map((t) => {
          const isCurrent = tier === t.id;
          const childLimit = TIER_CHILD_LIMIT[t.id];
          const isPaid = t.monthlyPrice !== null;

          // Package for this tier (null for free tier).
          const pkg =
            t.id === "family"
              ? familyPackage
              : t.id === "unlimited"
              ? unlimitedPackage
              : null;

          const isThisPurchasing = purchasingTier === t.id;
          const anyPurchaseInFlight = isPurchasing || !!purchasingTier;

          // Offerings loaded without error but this package wasn't in the list —
          // show a per-card "unavailable" state rather than a broken button.
          const isPackageMissing =
            isPaid && !isLoading && !showOfferingsError && !pkg;

          return (
            <Card
              key={t.id}
              style={
                isCurrent
                  ? { borderColor: t.accentColor, borderWidth: 2 }
                  : undefined
              }
            >
              <View style={{ gap: 14 }}>
                {/* Plan header: name left, price right */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 10,
                      flex: 1,
                    }}
                  >
                    <View
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        backgroundColor: t.accentMuted,
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Feather
                        name={
                          t.id === "free"
                            ? "user"
                            : t.id === "family"
                            ? "users"
                            : "star"
                        }
                        size={18}
                        color={t.accentColor}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text
                        style={[styles.tierName, { color: colors.foreground }]}
                      >
                        {t.label}
                      </Text>
                      <Text
                        style={{
                          fontFamily: "Inter_500Medium",
                          fontSize: 12,
                          color: colors.mutedForeground,
                        }}
                      >
                        {childLimit === Infinity
                          ? "Unlimited children"
                          : `Up to ${childLimit} child${childLimit === 1 ? "" : "ren"}`}
                      </Text>
                    </View>
                  </View>

                  {/* Price — prominent per Apple Guideline 3.1.2(c) */}
                  <View style={{ alignItems: "flex-end" }}>
                    <Text style={[styles.price, { color: t.accentColor }]}>
                      {isLoading && !loadTimedOut ? "—" : monthlyPriceLabel(t)}
                    </Text>
                    {tierHasTrial[t.id] && !isLoading ? (
                      <Text
                        style={[
                          styles.trialSubtext,
                          { color: colors.mutedForeground },
                        ]}
                      >
                        7-day free trial
                      </Text>
                    ) : null}
                  </View>
                </View>

                {/* Feature list */}
                <View style={{ gap: 8 }}>
                  {t.features.map((f) => (
                    <View
                      key={f}
                      style={{
                        flexDirection: "row",
                        gap: 8,
                        alignItems: "flex-start",
                      }}
                    >
                      <Feather
                        name="check"
                        size={14}
                        color={t.accentColor}
                        style={{ marginTop: 2 }}
                      />
                      <Text
                        style={[
                          styles.featureText,
                          { color: colors.foreground },
                        ]}
                      >
                        {f}
                      </Text>
                    </View>
                  ))}
                </View>

                {/* CTA */}
                {isCurrent ? (
                  // Current plan badge
                  <View
                    style={{
                      backgroundColor: t.accentMuted,
                      borderRadius: 12,
                      paddingVertical: 10,
                      alignItems: "center",
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: "Inter_700Bold",
                        fontSize: 13,
                        color: t.accentColor,
                      }}
                    >
                      Current plan
                    </Text>
                  </View>
                ) : t.id === "free" ? (
                  // Free tier — always accessible as a non-dead-end exit
                  <Button
                    label="Continue with Free plan"
                    variant="ghost"
                    onPress={handleContinueFree}
                  />
                ) : showOfferingsError ? null : isPackageMissing ? (
                  // Offerings loaded but this product wasn't found — show
                  // a tappable "unavailable" row so the user can retry.
                  <Pressable
                    onPress={handleRetry}
                    style={{
                      backgroundColor: colors.secondary,
                      borderRadius: 12,
                      paddingVertical: 10,
                      minHeight: 44,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    accessibilityRole="button"
                  >
                    <Text
                      style={{
                        fontFamily: "Inter_500Medium",
                        fontSize: 13,
                        color: colors.mutedForeground,
                      }}
                    >
                      Product unavailable — tap to retry
                    </Text>
                  </Pressable>
                ) : (
                  // Active purchase button — tapping goes directly to
                  // native StoreKit sheet with no intermediate modal.
                  // Trial eligibility is confirmed via live RC introPrice data;
                  // defaults to non-trial copy when eligibility is uncertain
                  // (Apple Guideline 3.1.2(c)).
                  <>
                    {(() => {
                      const pkgHasTrial = pkg?.product.introPrice != null;
                      const priceLabel = monthlyPriceLabel(t);
                      const ctaLabel = isLoading
                        ? "Loading…"
                        : isThisPurchasing
                        ? "Processing…"
                        : pkgHasTrial
                        ? `Start 7-Day Free Trial – then ${priceLabel}`
                        : `Subscribe for ${priceLabel}`;
                      const disclosureText =
                        !isLoading && pkgHasTrial
                          ? `Auto-renews at ${priceLabel} after trial until canceled.`
                          : !isLoading
                          ? `Auto-renews at ${priceLabel} until canceled.`
                          : null;
                      return (
                        <>
                          <Button
                            label={ctaLabel}
                            onPress={() =>
                              handlePurchase(t.id as "family" | "unlimited")
                            }
                            disabled={isLoading || anyPurchaseInFlight}
                            style={
                              isLoading || anyPurchaseInFlight
                                ? undefined
                                : { backgroundColor: t.accentColor }
                            }
                          />
                          {disclosureText ? (
                            <Text
                              style={{
                                fontFamily: "Inter_400Regular",
                                fontSize: 11,
                                color: colors.mutedForeground,
                                textAlign: "center",
                                lineHeight: 16,
                                marginTop: 6,
                              }}
                            >
                              {disclosureText}
                            </Text>
                          ) : null}
                        </>
                      );
                    })()}
                  </>
                )}
              </View>
            </Card>
          );
        })}

        {/* Purchase / restore error message */}
        {errorMsg ? (
          <Card>
            <View
              style={{ flexDirection: "row", gap: 10, alignItems: "flex-start" }}
            >
              <Feather
                name="alert-circle"
                size={16}
                color={colors.destructive}
                style={{ marginTop: 2 }}
              />
              <Text
                style={{
                  flex: 1,
                  fontFamily: "Inter_500Medium",
                  fontSize: 13,
                  color: colors.destructive,
                  lineHeight: 19,
                }}
              >
                {errorMsg}
              </Text>
            </View>
          </Card>
        ) : null}

        {/* Restore previous purchase */}
        <Pressable
          onPress={handleRestore}
          disabled={isRestoring || isPurchasing}
          style={{ alignItems: "center", paddingVertical: 12, minHeight: 44, justifyContent: "center" }}
        >
          {isRestoring ? (
            <ActivityIndicator color={colors.mutedForeground} />
          ) : (
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 13,
                color: colors.mutedForeground,
              }}
            >
              Restore previous purchase
            </Text>
          )}
        </Pressable>

        {/* Legal disclosure — required by Apple before charging */}
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 11,
            color: colors.mutedForeground,
            textAlign: "center",
            lineHeight: 16,
          }}
        >
          Payment is charged to your Apple ID account at confirmation of
          purchase. Subscriptions renew automatically at the listed price unless
          cancelled at least 24 hours before the end of the current billing
          period. Free trials automatically convert to paid subscriptions unless
          cancelled before the trial ends. Manage or cancel anytime in your Apple
          ID account settings.
        </Text>

        {/* Terms and Privacy — must be accessible from the subscription flow */}
        <View
          style={{ flexDirection: "row", justifyContent: "center", gap: 4 }}
        >
          <Pressable
            onPress={() => Linking.openURL("https://qoinapp.com/terms")}
            style={{ paddingHorizontal: 12, paddingVertical: 14, minHeight: 44, justifyContent: "center" }}
            accessibilityRole="link"
          >
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 11,
                color: colors.mutedForeground,
                textDecorationLine: "underline",
              }}
            >
              Terms of Use
            </Text>
          </Pressable>
          <Pressable
            onPress={() => Linking.openURL("https://qoinapp.com/privacy")}
            style={{ paddingHorizontal: 12, paddingVertical: 14, minHeight: 44, justifyContent: "center" }}
            accessibilityRole="link"
          >
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 11,
                color: colors.mutedForeground,
                textDecorationLine: "underline",
              }}
            >
              Privacy Policy
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontFamily: "Inter_700Bold",
    fontSize: 22,
    letterSpacing: -0.4,
    textAlign: "center",
  },
  sub: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
    lineHeight: 18,
  },
  tierName: {
    fontFamily: "Inter_700Bold",
    fontSize: 16,
    letterSpacing: -0.2,
  },
  price: {
    fontFamily: "Inter_700Bold",
    fontSize: 20,
    letterSpacing: -0.5,
  },
  trialSubtext: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
    marginTop: 1,
  },
  featureText: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
    flex: 1,
    lineHeight: 18,
  },
  errorBannerTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 14,
  },
  errorBannerBody: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    lineHeight: 19,
  },
  errorBannerSupport: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    textAlign: "center",
  },
});
