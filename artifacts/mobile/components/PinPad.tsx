import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect, useState } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import { useColors } from "@/hooks/useColors";

interface PinPadProps {
  length?: number;
  onComplete: (pin: string) => void;
  errorKey?: number;
  title?: string;
  subtitle?: string;
}

export function PinPad({
  length = 4,
  onComplete,
  errorKey,
  title,
  subtitle,
}: PinPadProps) {
  const colors = useColors();
  const { width: screenWidth } = useWindowDimensions();
  const [pin, setPin] = useState("");

  // Adapt sizing for iPad (≥768pt) vs phone
  const isLarge = screenWidth >= 768;
  const padMaxWidth = isLarge ? 440 : 320;
  const keyHeight = isLarge ? 76 : 64;
  const keyGap = isLarge ? 14 : 10;
  const rowGap = isLarge ? 14 : 10;
  const keyFontSize = isLarge ? 26 : 22;
  const dotSize = isLarge ? 22 : 18;

  useEffect(() => {
    if (errorKey !== undefined) {
      setPin("");
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
      }
    }
  }, [errorKey]);

  const press = (digit: string) => {
    if (pin.length >= length) return;
    const next = pin + digit;
    if (Platform.OS !== "web") {
      Haptics.selectionAsync().catch(() => {});
    }
    setPin(next);
    if (next.length === length) {
      setTimeout(() => {
        onComplete(next);
      }, 80);
    }
  };

  const back = () => {
    if (pin.length === 0) return;
    setPin(pin.slice(0, -1));
  };

  return (
    <View style={styles.container}>
      {title ? (
        <Text style={[styles.title, { color: colors.foreground }]}>{title}</Text>
      ) : null}
      {subtitle ? (
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>{subtitle}</Text>
      ) : null}

      <View style={[styles.dots, { gap: isLarge ? 18 : 14, marginBottom: isLarge ? 28 : 20 }]}>
        {Array.from({ length }).map((_, i) => {
          const filled = i < pin.length;
          return (
            <View
              key={i}
              style={[
                {
                  width: dotSize,
                  height: dotSize,
                  borderRadius: dotSize / 2,
                  borderWidth: 1.5,
                  borderColor: colors.border,
                  backgroundColor: filled ? colors.primary : "transparent",
                },
              ]}
            />
          );
        })}
      </View>

      <View style={[styles.pad, { maxWidth: padMaxWidth, gap: rowGap }]}>
        {[
          ["1", "2", "3"],
          ["4", "5", "6"],
          ["7", "8", "9"],
          ["", "0", "back"],
        ].map((row, ri) => (
          <View key={ri} style={[styles.row, { gap: keyGap }]}>
            {row.map((cell, ci) => {
              if (cell === "") return <View key={ci} style={[styles.key, { height: keyHeight }]} />;
              if (cell === "back") {
                return (
                  <Pressable
                    key={ci}
                    onPress={back}
                    style={({ pressed }) => [
                      styles.key,
                      {
                        height: keyHeight,
                        backgroundColor: pressed ? colors.muted : "transparent",
                      },
                    ]}
                    accessibilityLabel="Delete"
                    accessibilityRole="button"
                  >
                    <Feather name="delete" size={isLarge ? 26 : 22} color={colors.foreground} />
                  </Pressable>
                );
              }
              return (
                <Pressable
                  key={ci}
                  onPress={() => press(cell)}
                  style={({ pressed }) => [
                    styles.key,
                    {
                      height: keyHeight,
                      backgroundColor: pressed ? colors.muted : colors.card,
                      borderColor: colors.border,
                    },
                  ]}
                  accessibilityLabel={cell}
                  accessibilityRole="button"
                >
                  <Text style={[styles.keyText, { fontSize: keyFontSize, color: colors.foreground }]}>
                    {cell}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    width: "100%",
  },
  title: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    marginBottom: 16,
    textAlign: "center",
  },
  dots: {
    flexDirection: "row",
  },
  pad: {
    width: "100%",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  key: {
    flex: 1,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "transparent",
  },
  keyText: {
    fontFamily: "Inter_600SemiBold",
  },
});
