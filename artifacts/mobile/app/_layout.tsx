import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { setAuthTokenGetter, setBaseUrl } from "@workspace/api-client-react";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { Platform, useColorScheme } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { ErrorBoundary } from "@/components/ErrorBoundary";
import { AppProvider } from "@/context/AppContext";
import { initializeRevenueCat, SubscriptionProvider } from "@/lib/revenuecat";

if (Platform.OS !== "web") {
  try {
    initializeRevenueCat();
  } catch (e) {
    console.warn("[RevenueCat] Failed to initialize:", e);
  }
}

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

const apiDomain = process.env.EXPO_PUBLIC_DOMAIN;
if (apiDomain) {
  setBaseUrl(`https://${apiDomain}`);
}

const lessonsApiKey = process.env.EXPO_PUBLIC_LESSONS_API_KEY;
if (lessonsApiKey) {
  setAuthTokenGetter(() => lessonsApiKey);
}

function RootLayoutNav() {
  const scheme = useColorScheme();
  const bg = scheme === "dark" ? "#0F1729" : "#F0F4FF";
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: bg } }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="setup" options={{ presentation: "modal" }} />
      <Stack.Screen name="parent-gate" options={{ presentation: "modal" }} />
      <Stack.Screen name="paywall" options={{ presentation: "modal" }} />
      <Stack.Screen name="lesson/[id]" options={{ presentation: "card" }} />
      <Stack.Screen name="chore/[id]" options={{ presentation: "card" }} />
      <Stack.Screen name="chore/new" options={{ presentation: "modal" }} />
      <Stack.Screen name="child/new" options={{ presentation: "modal" }} />
      <Stack.Screen name="child/[id]" options={{ presentation: "card" }} />
      <Stack.Screen name="invite/[id]" options={{ presentation: "modal" }} />
      <Stack.Screen name="join" options={{ presentation: "card" }} />
      <Stack.Screen name="goal" options={{ presentation: "modal" }} />
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <GestureHandlerRootView>
            <KeyboardProvider>
              <AppProvider>
                <SubscriptionProvider>
                  <RootLayoutNav />
                </SubscriptionProvider>
              </AppProvider>
            </KeyboardProvider>
          </GestureHandlerRootView>
        </QueryClientProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
