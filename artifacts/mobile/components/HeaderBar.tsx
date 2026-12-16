import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

interface HeaderBarProps {
  title: string;
  subtitle?: string;
  rightLabel?: string;
  rightIcon?: keyof typeof Feather.glyphMap;
  onRightPress?: () => void;
  rightTone?: "primary" | "muted";
  showBack?: boolean;
}

export function HeaderBar({
  title,
  subtitle,
  rightLabel,
  rightIcon,
  onRightPress,
  rightTone = "primary",
  showBack,
}: HeaderBarProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 12 }]}>
      <View style={styles.row}>
        {showBack ? (
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.backBtn,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <Feather name="chevron-left" size={22} color={colors.foreground} />
          </Pressable>
        ) : null}
        <View style={{ flex: 1 }}>
          {subtitle ? (
            <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
              {subtitle}
            </Text>
          ) : null}
          <Text style={[styles.title, { color: colors.foreground }]}>{title}</Text>
        </View>
        {onRightPress ? (
          <Pressable
            onPress={onRightPress}
            style={({ pressed }) => [
              styles.rightBtn,
              {
                backgroundColor:
                  rightTone === "primary" ? colors.primary : colors.muted,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
            accessibilityRole="button"
          >
            {rightIcon ? (
              <Feather
                name={rightIcon}
                size={16}
                color={rightTone === "primary" ? colors.primaryForeground : colors.foreground}
              />
            ) : null}
            {rightLabel ? (
              <Text
                style={[
                  styles.rightLabel,
                  {
                    color:
                      rightTone === "primary"
                        ? colors.primaryForeground
                        : colors.foreground,
                  },
                ]}
              >
                {rightLabel}
              </Text>
            ) : null}
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.6,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    marginBottom: 2,
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  rightBtn: {
    paddingHorizontal: 14,
    height: 44,
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  rightLabel: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
});
