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
import { HeaderBar } from "@/components/HeaderBar";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const ICON_OPTIONS: { name: string; icon: keyof typeof import("@expo/vector-icons").Feather.glyphMap }[] = [
  { name: "star", icon: "star" },
  { name: "music", icon: "music" },
  { name: "book", icon: "book" },
  { name: "heart", icon: "heart" },
  { name: "smile", icon: "smile" },
  { name: "sun", icon: "sun" },
  { name: "moon", icon: "moon" },
  { name: "feather", icon: "feather" },
  { name: "shopping-bag", icon: "shopping-bag" },
  { name: "package", icon: "package" },
  { name: "gift", icon: "gift" },
  { name: "tool", icon: "tool" },
];

const REWARD_PRESETS = [50, 100, 200, 300, 500, 1000];

export default function NewChoreScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const app = useApp();

  const [title, setTitle] = useState("");
  const [reward, setReward] = useState(100);
  const [iconName, setIconName] = useState("star");

  const submit = () => {
    if (title.trim().length === 0) return;
    app.addCustomChore(title, reward, iconName);
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <HeaderBar showBack subtitle="Custom" title="New task" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingBottom: 40 + insets.bottom,
            gap: 16,
          }}
          keyboardShouldPersistTaps="handled"
        >
          <Card>
            <Text style={[styles.label, { color: colors.mutedForeground }]}>
              Chore name
            </Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="e.g. Practice piano for 20 minutes"
              placeholderTextColor={colors.mutedForeground}
              style={[
                styles.input,
                {
                  color: colors.foreground,
                  borderColor: colors.border,
                },
              ]}
              autoFocus
              returnKeyType="done"
            />
          </Card>

          <Card>
            <Text style={[styles.label, { color: colors.mutedForeground }]}>
              Reward
            </Text>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                gap: 8,
                marginTop: 4,
              }}
            >
              {REWARD_PRESETS.map((cents) => {
                const active = cents === reward;
                return (
                  <Pressable
                    key={cents}
                    onPress={() => setReward(cents)}
                    style={({ pressed }) => [
                      {
                        paddingHorizontal: 14,
                        paddingVertical: 10,
                        minHeight: 44,
                        borderRadius: 999,
                        backgroundColor: active
                          ? colors.foreground
                          : colors.card,
                        borderWidth: 1,
                        borderColor: active ? colors.foreground : colors.border,
                        opacity: pressed ? 0.85 : 1,
                        alignItems: "center",
                        justifyContent: "center",
                      },
                    ]}
                    accessibilityRole="button"
                  >
                    <Text
                      style={{
                        fontFamily: "Inter_700Bold",
                        fontSize: 14,
                        color: active ? colors.background : colors.foreground,
                      }}
                    >
                      ${(cents / 100).toFixed(2)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </Card>

          <Card>
            <Text style={[styles.label, { color: colors.mutedForeground }]}>
              Icon
            </Text>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                gap: 10,
                marginTop: 4,
              }}
            >
              {ICON_OPTIONS.map((opt) => {
                const active = opt.name === iconName;
                return (
                  <Pressable
                    key={opt.name}
                    onPress={() => setIconName(opt.name)}
                    style={({ pressed }) => [
                      {
                        width: 50,
                        height: 50,
                        borderRadius: 14,
                        alignItems: "center",
                        justifyContent: "center",
                        borderWidth: 1.5,
                        borderColor: active ? colors.primary : colors.border,
                        backgroundColor: active ? colors.muted : colors.card,
                        opacity: pressed ? 0.85 : 1,
                      },
                    ]}
                  >
                    <Feather
                      name={opt.icon}
                      size={20}
                      color={active ? colors.primary : colors.foreground}
                    />
                  </Pressable>
                );
              })}
            </View>
          </Card>

          <Button
            label="Save task"
            onPress={submit}
            disabled={title.trim().length === 0}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  input: {
    fontFamily: "Inter_500Medium",
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
});
