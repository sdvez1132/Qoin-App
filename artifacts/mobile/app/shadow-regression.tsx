import React from "react";
import { Platform, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Card } from "@/components/Card";
import { useColors } from "@/hooks/useColors";

const SHADOW_CHECK_CARD_COUNT = 10;
const isShadowCheckEnabled =
  __DEV__ || process.env.EXPO_PUBLIC_RUNTIME_SHADOW_SMOKE === "1";

export default function ShadowRegressionScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  if (!isShadowCheckEnabled) return null;

  return (
    <View
      testID="scroll-shadow-screen"
      style={{ flex: 1, backgroundColor: colors.background }}
    >
      <Text
        style={{
          paddingHorizontal: 20,
          paddingTop: Math.max(insets.top, 16),
          paddingBottom: 8,
          color: colors.foreground,
          fontFamily: "Inter_700Bold",
          fontSize: 20,
        }}
      >
        Scroll shadow check
      </Text>
      {Platform.OS === "android" ? (
        <ScrollView
          testID="scroll-shadow-list"
          removeClippedSubviews={false}
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingTop: 12,
            paddingBottom: 28 + insets.bottom,
            gap: 16,
          }}
        >
          {Array.from({ length: SHADOW_CHECK_CARD_COUNT }, (_, index) => {
            const isFirst = index === 0;
            const isLast = index === SHADOW_CHECK_CARD_COUNT - 1;
            const label = isFirst
              ? "Top edge card"
              : isLast
                ? "Bottom edge card"
                : `Middle card ${index + 1}`;
            const testID = isFirst
              ? "scroll-shadow-card-top"
              : isLast
                ? "scroll-shadow-card-bottom"
                : `scroll-shadow-card-${index + 1}`;

            return (
              <Card
                key={testID}
                testID={testID}
                accessibilityLabel={label}
                style={{ minHeight: 100, justifyContent: "center" }}
              >
                <Text
                  style={{
                    color: colors.foreground,
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 16,
                  }}
                >
                  {label}
                </Text>
                <Text
                  style={{
                    marginTop: 6,
                    color: colors.mutedForeground,
                    fontFamily: "Inter_400Regular",
                    fontSize: 13,
                  }}
                >
                  Check that the card shadow stays visible at the scroll edge.
                </Text>
              </Card>
            );
          })}
        </ScrollView>
      ) : (
        <Text
          style={{
            paddingHorizontal: 20,
            color: colors.mutedForeground,
            fontFamily: "Inter_400Regular",
            fontSize: 14,
          }}
        >
          This visual check is for Android.
        </Text>
      )}
    </View>
  );
}
