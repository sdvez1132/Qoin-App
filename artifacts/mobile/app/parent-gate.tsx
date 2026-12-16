import * as LocalAuthentication from "expo-local-authentication";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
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
import { PinPad } from "@/components/PinPad";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import {
  getLockoutState,
  isLocked,
  recordPinFailure,
  remainingLockoutMs,
  resetLockout,
  type LockoutState,
} from "@/lib/securePin";

const MAX_PIN_ATTEMPTS = 5;
const MAX_VERIFY_ATTEMPTS = 3;
const VERIFY_LOCKOUT_MS = 10 * 60 * 1000;

type Step = "pin" | "forgot-verify" | "new-pin" | "new-pin-confirm";

function formatSeconds(ms: number): string {
  const s = Math.ceil(ms / 1000);
  if (s >= 60) {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return r > 0 ? `${m}m ${r}s` : `${m}m`;
  }
  return `${s}s`;
}

export default function ParentGate() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const app = useApp();

  const [step, setStep] = useState<Step>("pin");
  const [errorKey, setErrorKey] = useState(0);
  const [lockout, setLockout] = useState<LockoutState>({ failures: 0, lockedUntil: 0, lockoutRound: 0 });
  const [remainingMs, setRemainingMs] = useState(0);
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [verifyName, setVerifyName] = useState("");
  const [verifyError, setVerifyError] = useState(false);
  const [verifyAttempts, setVerifyAttempts] = useState(0);
  const [verifyLockedUntil, setVerifyLockedUntil] = useState(0);
  const [newPin, setNewPin] = useState("");
  const [pinErrorKey, setPinErrorKey] = useState(0);

  useEffect(() => {
    (async () => {
      const state = await getLockoutState();
      setLockout(state);
      if (isLocked(state)) {
        setRemainingMs(remainingLockoutMs(state));
        startCountdown();
      }
    })();
    if (Platform.OS !== "web") {
      LocalAuthentication.hasHardwareAsync().then((has) => {
        if (has) LocalAuthentication.isEnrolledAsync().then(setBiometricAvailable);
      });
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  function startCountdown() {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(async () => {
      const state = await getLockoutState();
      const ms = remainingLockoutMs(state);
      setRemainingMs(ms);
      if (ms <= 0) {
        setLockout({ failures: 0, lockedUntil: 0, lockoutRound: state.lockoutRound });
        if (timerRef.current) clearInterval(timerRef.current);
      }
    }, 500);
  }

  const handleBiometric = useCallback(async () => {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Verify parent identity",
      fallbackLabel: "Use PIN",
      cancelLabel: "Cancel",
    });
    if (result.success) {
      app.setMode("parent");
      app.setCurrentChildId(null);
      router.back();
    }
  }, [router, app]);

  const handle = useCallback(
    async (entered: string) => {
      const state = await getLockoutState();
      if (isLocked(state)) {
        setRemainingMs(remainingLockoutMs(state));
        return;
      }
      const ok = await app.switchToParent(entered);
      if (ok) {
        router.back();
      } else {
        const next = await recordPinFailure();
        setLockout(next);
        setErrorKey((k) => k + 1);
        if (isLocked(next)) {
          setRemainingMs(remainingLockoutMs(next));
          startCountdown();
        }
      }
    },
    [app, router],
  );

  function handleForgotPress() {
    setVerifyName("");
    setVerifyError(false);
    setVerifyAttempts(0);
    setVerifyLockedUntil(0);
    setStep("forgot-verify");
  }

  function handleVerifyName() {
    const now = Date.now();
    if (verifyLockedUntil > 0 && now >= verifyLockedUntil) {
      setVerifyAttempts(0);
      setVerifyLockedUntil(0);
      setVerifyError(false);
    }
    if (now < verifyLockedUntil) return;
    const stored = (app.parent?.name ?? "").trim().toLowerCase();
    const entered = verifyName.trim().toLowerCase();
    if (entered.length === 0 || entered !== stored) {
      const next = (verifyLockedUntil > 0 && now >= verifyLockedUntil ? 0 : verifyAttempts) + 1;
      setVerifyAttempts(next);
      setVerifyError(true);
      if (next >= MAX_VERIFY_ATTEMPTS) {
        setVerifyLockedUntil(now + VERIFY_LOCKOUT_MS);
      }
      return;
    }
    setVerifyError(false);
    setVerifyAttempts(0);
    setVerifyLockedUntil(0);
    setNewPin("");
    setStep("new-pin");
  }

  const handleNewPin = useCallback((entered: string) => {
    setNewPin(entered);
    setStep("new-pin-confirm");
  }, []);

  const handleConfirmPin = useCallback(
    async (entered: string) => {
      if (entered !== newPin) {
        setPinErrorKey((k) => k + 1);
        setNewPin("");
        setStep("new-pin");
        return;
      }
      await app.changePin(entered);
      await resetLockout();
      app.setMode("parent");
      app.setCurrentChildId(null);
      router.back();
    },
    [app, newPin, router],
  );

  const locked = isLocked(lockout);
  const attemptsLeft = Math.max(0, MAX_PIN_ATTEMPTS - lockout.failures);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: insets.top + 24,
      }}
    >
      {/* Centered content container — caps width on iPad */}
      <View style={styles.centeredContent}>
        <View style={{ paddingHorizontal: 20 }}>
          <Pressable
            onPress={() => {
              if (step !== "pin") {
                setStep("pin");
              } else {
                router.back();
              }
            }}
            style={styles.cancelBtn}
            accessibilityRole="button"
            accessibilityLabel={step !== "pin" ? "Back" : "Cancel"}
          >
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                color: colors.mutedForeground,
                fontSize: 15,
              }}
            >
              {step !== "pin" ? "Back" : "Cancel"}
            </Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: "center", gap: 16, paddingBottom: 24, paddingHorizontal: 20 }}
          keyboardShouldPersistTaps="handled"
        >

          {step === "pin" ? (
            <>
              <Card>
                {locked ? (
                  <View style={styles.lockoutBox}>
                    <Text style={styles.lockoutIcon}>🔒</Text>
                    <Text style={[styles.lockoutTitle, { color: colors.destructive }]}>
                      Too many attempts
                    </Text>
                    <Text style={[styles.lockoutSub, { color: colors.mutedForeground }]}>
                      Try again in
                    </Text>
                    <Text style={[styles.lockoutCountdown, { color: colors.foreground }]}>
                      {formatSeconds(remainingMs)}
                    </Text>
                  </View>
                ) : (
                  <PinPad
                    title="Parent PIN"
                    subtitle={
                      lockout.failures > 0
                        ? `Incorrect PIN — ${attemptsLeft} attempt${attemptsLeft === 1 ? "" : "s"} left`
                        : "Enter your 4-digit PIN to manage the family"
                    }
                    onComplete={handle}
                    errorKey={errorKey}
                  />
                )}
              </Card>

              {biometricAvailable && !locked ? (
                <View style={{ gap: 6 }}>
                  <Pressable
                    onPress={handleBiometric}
                    style={[styles.secondaryBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
                    accessibilityRole="button"
                  >
                    <Text style={[styles.secondaryText, { color: colors.foreground }]}>
                      Use Face ID / Touch ID
                    </Text>
                  </Pressable>
                  <Text style={[styles.biometricNote, { color: colors.mutedForeground }]}>
                    Uses biometrics saved on this device. Make sure only your face or fingerprint is enrolled.
                  </Text>
                </View>
              ) : null}

              <Pressable
                onPress={handleForgotPress}
                style={styles.forgotBtn}
                accessibilityRole="button"
              >
                <Text style={[styles.forgotText, { color: colors.mutedForeground }]}>
                  Forgot PIN?
                </Text>
              </Pressable>
            </>
          ) : null}

          {step === "forgot-verify" ? (
            <KeyboardAvoidingView
              behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
              <Card>
                <Text style={[styles.stepTitle, { color: colors.foreground }]}>
                  Verify it's you
                </Text>
                <Text style={[styles.stepSub, { color: colors.mutedForeground }]}>
                  Type your parent name exactly as you set it up.
                </Text>
                <TextInput
                  value={verifyName}
                  onChangeText={(t) => {
                    setVerifyName(t);
                    setVerifyError(false);
                  }}
                  placeholder="Your name"
                  placeholderTextColor={colors.mutedForeground}
                  autoFocus
                  autoCapitalize="words"
                  returnKeyType="done"
                  onSubmitEditing={handleVerifyName}
                  style={[
                    styles.nameInput,
                    {
                      color: colors.foreground,
                      borderColor: verifyError ? colors.destructive : colors.border,
                      backgroundColor: colors.background,
                    },
                  ]}
                />
                {verifyError && Date.now() < verifyLockedUntil ? (
                  <Text style={[styles.errorText, { color: colors.destructive }]}>
                    Too many attempts — try again in 10 minutes.
                  </Text>
                ) : verifyError ? (
                  <Text style={[styles.errorText, { color: colors.destructive }]}>
                    Name doesn't match — {MAX_VERIFY_ATTEMPTS - verifyAttempts} attempt{MAX_VERIFY_ATTEMPTS - verifyAttempts === 1 ? "" : "s"} left.
                  </Text>
                ) : null}
                <Button
                  label="Continue"
                  onPress={handleVerifyName}
                  disabled={verifyName.trim().length === 0 || Date.now() < verifyLockedUntil}
                  style={{ marginTop: 16 }}
                />
              </Card>
            </KeyboardAvoidingView>
          ) : null}

          {step === "new-pin" ? (
            <Card>
              <PinPad
                title="Create new PIN"
                subtitle="Choose a new 4-digit PIN"
                onComplete={handleNewPin}
                errorKey={pinErrorKey}
              />
            </Card>
          ) : null}

          {step === "new-pin-confirm" ? (
            <Card>
              <PinPad
                title="Confirm new PIN"
                subtitle="Enter the same digits again"
                onComplete={handleConfirmPin}
                errorKey={pinErrorKey}
              />
            </Card>
          ) : null}

        </ScrollView>
      </View>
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
  cancelBtn: {
    alignSelf: "flex-end",
    minHeight: 44,
    paddingHorizontal: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  lockoutBox: {
    alignItems: "center",
    paddingVertical: 24,
    gap: 8,
  },
  lockoutIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  lockoutTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 18,
  },
  lockoutSub: {
    fontFamily: "Inter_500Medium",
    fontSize: 14,
  },
  lockoutCountdown: {
    fontFamily: "Inter_700Bold",
    fontSize: 40,
    letterSpacing: 2,
    marginTop: 4,
  },
  secondaryBtn: {
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 14,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
  },
  forgotBtn: {
    alignItems: "center",
    minHeight: 44,
    justifyContent: "center",
  },
  forgotText: {
    fontFamily: "Inter_500Medium",
    fontSize: 15,
  },
  biometricNote: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    textAlign: "center",
    lineHeight: 16,
    paddingHorizontal: 8,
  },
  stepTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 20,
    letterSpacing: -0.3,
    marginBottom: 6,
  },
  stepSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  nameInput: {
    fontFamily: "Inter_500Medium",
    fontSize: 17,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  errorText: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
    marginTop: 8,
  },
});
