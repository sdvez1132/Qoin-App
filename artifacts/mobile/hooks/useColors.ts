import { useColorScheme } from "react-native";

import colors from "@/constants/colors";

/**
 * Returns the design tokens for the current color scheme.
 *
 * The returned object contains all color tokens for the active palette
 * plus scheme-independent values like `radius`.
 */
export function useColors() {
  const scheme = useColorScheme();
  const palette = scheme === "dark" ? colors.dark : colors.light;
  const isDark = scheme === "dark";

  return {
    ...palette,
    radius: colors.radius,
    cardShadow: isDark
      ? "0px 6px 16px rgba(139, 163, 216, 0.28)"
      : "0px 6px 16px rgba(26, 16, 64, 0.07)",
    buttonShadow: isDark
      ? "0px 2px 8px rgba(0, 196, 122, 0.32)"
      : "0px 2px 4px rgba(0, 0, 0, 0.1)",
  };
}
