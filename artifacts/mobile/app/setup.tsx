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

import * as WebBrowser from "expo-web-browser";

import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PinPad } from "@/components/PinPad";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

export default function SetupScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const app = useApp();

  const [step, setStep] = useState<"name" | "pin" | "confirm">("name");
  const [name, setName] = useState("");
  const [pin, setPin] = useState("");
  const [pinMismatch, setPinMismatch] = useState(false);
  const [errorKey, setErrorKey] = useState(0);

  const handleName = () => {
    if (name.trim().length === 0) return;
    setStep("pin");
  };

  const handlePin = (entered: string) => {
    setPin(entered);
    setPinMismatch(false);
    setStep("confirm");
  };

  const handleConfirm = async (entered: string) => {
    if (entered !== pin) {
      setPinMismatch(true);
      setErrorKey((k) => k + 1);
      setPin("");
      setStep("pin");
      return;
    }
    setPinMismatch(false);
    await app.completeSetup(name, pin);
    router.replace("/");
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: insets.top + 24,
      }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        {/* Centered content container — caps width on iPad */}
        <View style={styles.centeredContent}>
          <View style={{ paddingHorizontal: 24, gap: 8, marginBottom: 24 }}>
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: colors.foreground,
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 12,
              }}
            >
              <Feather name="dollar-sign" size={28} color={colors.accent} />
            </View>
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 32,
                color: colors.foreground,
                letterSpacing: -1,
              }}
            >
              Welcome to Qoin Wealth
            </Text>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 15,
                color: colors.mutedForeground,
                lineHeight: 22,
              }}
            >
              A quick setup to keep your kids&apos; learning and earnings safe.
            </Text>
          </View>

          <ScrollView
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
            keyboardShouldPersistTaps="handled"
          >
            {step === "name" ? (
              <Card>
                <Text style={[styles.label, { color: colors.mutedForeground }]}>
                  Your name
                </Text>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Parent name"
                  placeholderTextColor={colors.mutedForeground}
                  style={[
                    styles.input,
                    {
                      color: colors.foreground,
                      borderColor: colors.border,
                      backgroundColor: colors.background,
                    },
                  ]}
                  autoFocus
                  returnKeyType="done"
                  onSubmitEditing={handleName}
                />
                <Button
                  label="Continue"
                  onPress={handleName}
                  disabled={name.trim().length === 0}
                  style={{ marginTop: 16 }}
                />

                {/* Legal copy — stacked column so lines never overlap at any width */}
                <View style={styles.legalArea}>
                  <Text style={[styles.legalLine, { color: colors.mutedForeground }]}>
                    By continuing, you agree to the
                  </Text>
                  <Pressable
                    onPress={() =>
                      WebBrowser.openBrowserAsync("https://qoinapp.com/terms")
                    }
                    style={styles.legalLinkPressable}
                    accessibilityRole="link"
                  >
                    <Text
                      style={[
                        styles.legalLinkText,
                        { color: colors.mutedForeground },
                      ]}
                    >
                      Terms of Service
                    </Text>
                  </Pressable>
                  <Text style={[styles.legalLine, { color: colors.mutedForeground }]}>
                    and
                  </Text>
                  <Pressable
                    onPress={() =>
                      WebBrowser.openBrowserAsync("https://qoinapp.com/privacy")
                    }
                    style={styles.legalLinkPressable}
                    accessibilityRole="link"
                  >
                    <Text
                      style={[
                        styles.legalLinkText,
                        { color: colors.mutedForeground },
                      ]}
                    >
                      Privacy Policy.
                    </Text>
                  </Pressable>
                </View>
              </Card>
            ) : null}

            {step === "pin" ? (
              <Card>
                {pinMismatch ? (
                  <View
                    style={{
                      backgroundColor: "#FEE2E2",
                      borderRadius: 10,
                      paddingVertical: 10,
                      paddingHorizontal: 14,
                      marginBottom: 16,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <Feather name="alert-circle" size={16} color="#DC2626" />
                    <Text
                      style={{
                        fontFamily: "Inter_500Medium",
                        fontSize: 13,
                        color: "#DC2626",
                        flex: 1,
                      }}
                    >
                      PINs didn&apos;t match — please try again.
                    </Text>
                  </View>
                ) : null}
                <PinPad
                  title="Create a parent PIN"
                  subtitle="Used to switch out of kid mode"
                  onComplete={handlePin}
                  errorKey={errorKey}
                />
              </Card>
            ) : null}

            {step === "confirm" ? (
              <Card>
                <PinPad
                  title="Confirm your PIN"
                  subtitle="Type the same 4 digits again"
                  onComplete={handleConfirm}
                  errorKey={errorKey}
                />
              </Card>
            ) : null}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  centeredContent: {
    flex: 1,
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
  },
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
  legalArea: {
    marginTop: 20,
    alignItems: "center",
    gap: 0,
  },
  legalLine: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
  },
  legalLinkPressable: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: 8,
    alignItems: "center",
  },
  legalLinkText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    textDecorationLine: "underline",
  },
});
