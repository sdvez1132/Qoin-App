import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const PRICE_PRESETS = [500, 1000, 2000, 5000, 10000, 25000];

function formatPreset(cents: number): string {
  return `$${(cents / 100).toFixed(0)}`;
}

export default function GoalScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const app = useApp();

  const childId = app.currentChildId;
  const child = childId ? app.getChild(childId) : undefined;
  const existing = childId ? app.getWishlistGoal(childId) : undefined;

  const [title, setTitle] = useState(existing?.title ?? "");
  const [priceCents, setPriceCents] = useState<number | null>(
    existing?.priceCents ?? null,
  );
  const [priceText, setPriceText] = useState(
    existing ? (existing.priceCents / 100).toFixed(2) : "",
  );
  const [error, setError] = useState<string | null>(null);

  if (!child) return null;

  const c = child;

  function handlePriceText(text: string) {
    setPriceText(text);
    const num = parseFloat(text);
    if (!isNaN(num) && num > 0) {
      setPriceCents(Math.round(num * 100));
    } else {
      setPriceCents(null);
    }
  }

  function selectPreset(cents: number) {
    setPriceCents(cents);
    setPriceText((cents / 100).toFixed(2));
  }

  function handleSave() {
    setError(null);
    if (!title.trim()) {
      setError("Give your goal a name.");
      return;
    }
    if (!priceCents || priceCents <= 0) {
      setError("Enter a price greater than $0.");
      return;
    }
    if (priceCents > 100000) {
      setError("Max goal is $1,000.");
      return;
    }
    app.setWishlistGoal(c.id, title.trim(), priceCents);
    router.back();
  }

  function handleClear() {
    app.clearWishlistGoal(c.id);
    router.back();
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 24}
    >
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 32 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              backgroundColor: colors.savingsMuted,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Feather name="star" size={26} color={colors.savings} />
          </View>
          <Text style={[styles.title, { color: colors.foreground }]}>
            {existing ? "Edit my goal" : "Set a savings goal"}
          </Text>
          <Text style={[styles.sub, { color: colors.mutedForeground }]}>
            What do you want to save up for, {c.name}?
          </Text>
        </View>

        <Card>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            WHAT DO YOU WANT?
          </Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="e.g. New bike, video game..."
            placeholderTextColor={colors.mutedForeground}
            style={[
              styles.input,
              {
                color: colors.foreground,
                borderColor: colors.border,
                backgroundColor: colors.background,
              },
            ]}
            maxLength={60}
            returnKeyType="next"
          />
        </Card>

        <Card>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            HOW MUCH DOES IT COST?
          </Text>
          <View style={styles.priceRow}>
            <Text style={[styles.currencySymbol, { color: colors.foreground }]}>
              $
            </Text>
            <TextInput
              value={priceText}
              onChangeText={handlePriceText}
              placeholder="0.00"
              placeholderTextColor={colors.mutedForeground}
              keyboardType="decimal-pad"
              style={[
                styles.priceInput,
                {
                  color: colors.foreground,
                  borderColor: colors.border,
                  backgroundColor: colors.background,
                },
              ]}
            />
          </View>
          <View style={styles.presets}>
            {PRICE_PRESETS.map((p) => (
              <Pressable
                key={p}
                onPress={() => selectPreset(p)}
                style={[
                  styles.presetChip,
                  {
                    backgroundColor:
                      priceCents === p ? colors.savings : colors.muted,
                    borderRadius: colors.radius,
                  },
                ]}
                accessibilityRole="button"
              >
                <Text
                  style={[
                    styles.presetText,
                    {
                      color:
                        priceCents === p
                          ? colors.savingsForeground
                          : colors.mutedForeground,
                    },
                  ]}
                >
                  {formatPreset(p)}
                </Text>
              </Pressable>
            ))}
          </View>
        </Card>

        {error ? (
          <Text style={[styles.error, { color: colors.destructive }]}>
            {error}
          </Text>
        ) : null}

        <Button label="Save my goal" onPress={handleSave} />

        {existing ? (
          <Pressable
            onPress={handleClear}
            style={styles.textAction}
            accessibilityRole="button"
          >
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 14,
                color: colors.destructive,
              }}
            >
              Remove goal
            </Text>
          </Pressable>
        ) : (
          <Pressable
            onPress={() => router.back()}
            style={styles.textAction}
            accessibilityRole="button"
          >
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 14,
                color: colors.mutedForeground,
              }}
            >
              Maybe later
            </Text>
          </Pressable>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 14,
  },
  header: {
    alignItems: "center",
    gap: 8,
    paddingVertical: 8,
  },
  title: {
    fontFamily: "Inter_700Bold",
    fontSize: 22,
    letterSpacing: -0.4,
  },
  sub: {
    fontFamily: "Inter_500Medium",
    fontSize: 14,
    textAlign: "center",
  },
  label: {
    fontFamily: "Inter_700Bold",
    fontSize: 11,
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  input: {
    fontFamily: "Inter_500Medium",
    fontSize: 16,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 14,
  },
  currencySymbol: {
    fontFamily: "Inter_700Bold",
    fontSize: 24,
  },
  priceInput: {
    fontFamily: "Inter_700Bold",
    fontSize: 28,
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
    letterSpacing: -0.5,
  },
  presets: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  presetChip: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  presetText: {
    fontFamily: "Inter_700Bold",
    fontSize: 14,
  },
  textAction: {
    alignItems: "center",
    minHeight: 44,
    justifyContent: "center",
  },
  error: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
    textAlign: "center",
  },
});
