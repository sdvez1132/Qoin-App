import { Feather } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

interface RewardEditorProps {
  value: number;
  onChange: (cents: number) => void;
  label?: string;
  presets?: number[];
}

const DEFAULT_PRESETS = [50, 100, 200, 300, 500, 1000];

export function RewardEditor({
  value,
  onChange,
  label = "Reward",
  presets = DEFAULT_PRESETS,
}: RewardEditorProps) {
  const colors = useColors();

  const dec = () => onChange(Math.max(25, value - 25));
  const inc = () => onChange(Math.min(5000, value + 25));

  return (
    <View style={styles.wrap}>
      <View style={styles.headerRow}>
        <Text style={[styles.label, { color: colors.mutedForeground }]}>
          {label}
        </Text>
        <View style={styles.stepper}>
          <Pressable
            onPress={dec}
            style={({ pressed }) => [
              styles.stepBtn,
              {
                backgroundColor: colors.muted,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
            accessibilityLabel="Decrease reward"
            accessibilityRole="button"
          >
            <Feather name="minus" size={16} color={colors.foreground} />
          </Pressable>
          <Text style={[styles.value, { color: colors.foreground }]}>
            ${(value / 100).toFixed(2)}
          </Text>
          <Pressable
            onPress={inc}
            style={({ pressed }) => [
              styles.stepBtn,
              {
                backgroundColor: colors.muted,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
            accessibilityLabel="Increase reward"
            accessibilityRole="button"
          >
            <Feather name="plus" size={16} color={colors.foreground} />
          </Pressable>
        </View>
      </View>

      <View style={styles.chips}>
        {presets.map((cents) => {
          const active = cents === value;
          return (
            <Pressable
              key={cents}
              onPress={() => onChange(cents)}
              style={({ pressed }) => [
                styles.chip,
                {
                  backgroundColor: active ? colors.foreground : colors.background,
                  borderColor: active ? colors.foreground : colors.border,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
              accessibilityRole="button"
            >
              <Text
                style={{
                  fontFamily: "Inter_700Bold",
                  fontSize: 13,
                  color: active ? colors.background : colors.foreground,
                }}
              >
                ${(cents / 100).toFixed(2)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 10,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  value: {
    fontFamily: "Inter_700Bold",
    fontSize: 16,
    minWidth: 60,
    textAlign: "center",
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
});
