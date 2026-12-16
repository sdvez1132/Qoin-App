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

import { Avatar } from "@/components/Avatar";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { HeaderBar } from "@/components/HeaderBar";
import { CHILD_COLORS } from "@/constants/data";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

export default function NewChildScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const app = useApp();

  const usedColors = new Set(app.children.map((c) => c.color));
  const initialColor =
    CHILD_COLORS.find((c) => !usedColors.has(c)) ?? CHILD_COLORS[0]!;

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [color, setColor] = useState(initialColor);

  const submit = () => {
    const trimmed = name.trim();
    if (trimmed.length === 0) return;
    const parsedAge = age.trim().length > 0 ? parseInt(age.trim(), 10) : undefined;
    const validAge = parsedAge !== undefined && !isNaN(parsedAge) && parsedAge > 0 && parsedAge < 19
      ? parsedAge
      : undefined;
    app.addChild(trimmed, color, validAge);
    router.replace("/(tabs)/family");
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <HeaderBar showBack subtitle="Family" title="Add a child" />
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
            <View style={{ alignItems: "center", paddingVertical: 8 }}>
              <Avatar name={name || "?"} color={color} size={84} />
              <Text
                style={{
                  marginTop: 12,
                  fontFamily: "Inter_500Medium",
                  fontSize: 13,
                  color: colors.mutedForeground,
                }}
              >
                Preview
              </Text>
            </View>
          </Card>

          <Card>
            <Text style={[styles.label, { color: colors.mutedForeground }]}>
              Child&apos;s name
            </Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="First name"
              placeholderTextColor={colors.mutedForeground}
              style={[
                styles.input,
                {
                  color: colors.foreground,
                  borderColor: colors.border,
                },
              ]}
              autoFocus
              returnKeyType="next"
              onSubmitEditing={() => {}}
            />
          </Card>

          <Card>
            <Text style={[styles.label, { color: colors.mutedForeground }]}>
              Age <Text style={{ fontFamily: "Inter_400Regular", textTransform: "none", letterSpacing: 0 }}>(optional — helps personalize AI lessons)</Text>
            </Text>
            <TextInput
              value={age}
              onChangeText={(v) => {
                if (/^\d{0,2}$/.test(v)) setAge(v);
              }}
              placeholder="e.g. 8"
              placeholderTextColor={colors.mutedForeground}
              keyboardType="number-pad"
              maxLength={2}
              style={[
                styles.input,
                {
                  color: colors.foreground,
                  borderColor: colors.border,
                },
              ]}
              returnKeyType="done"
              onSubmitEditing={submit}
            />
          </Card>

          <Card>
            <Text style={[styles.label, { color: colors.mutedForeground }]}>
              Pick a color
            </Text>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                gap: 12,
                marginTop: 4,
              }}
            >
              {CHILD_COLORS.map((c) => {
                const active = c === color;
                return (
                  <Pressable
                    key={c}
                    onPress={() => setColor(c)}
                    style={({ pressed }) => [
                      {
                        width: 44,
                        height: 44,
                        borderRadius: 22,
                        backgroundColor: c,
                        alignItems: "center",
                        justifyContent: "center",
                        borderWidth: active ? 3 : 0,
                        borderColor: colors.foreground,
                        opacity: pressed ? 0.85 : 1,
                      },
                    ]}
                  >
                    {active ? (
                      <Feather name="check" size={20} color="#FFFFFF" />
                    ) : null}
                  </Pressable>
                );
              })}
            </View>
          </Card>

          <Button
            label="Add child"
            onPress={submit}
            disabled={name.trim().length === 0}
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
    fontSize: 17,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
});
