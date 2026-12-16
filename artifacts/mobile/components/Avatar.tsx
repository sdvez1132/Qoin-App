import React from "react";
import { StyleSheet, Text, View, ViewStyle } from "react-native";

import { getReadableTextColor } from "@/lib/color-contrast";

interface AvatarProps {
  name: string;
  color: string;
  size?: number;
  style?: ViewStyle;
  textColor?: string;
}

export function Avatar({
  name,
  color,
  size = 44,
  style,
  textColor,
}: AvatarProps) {
  const initial = (name || "?").trim().charAt(0).toUpperCase();
  return (
    <View
      style={[
        styles.base,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: color },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          { fontSize: size * 0.42, color: textColor ?? getReadableTextColor(color) },
        ]}
      >
        {initial}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontFamily: "Inter_700Bold",
  },
});
