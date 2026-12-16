import AsyncStorage from "@react-native-async-storage/async-storage";
import Constants, { ExecutionEnvironment } from "expo-constants";
import * as StoreReview from "expo-store-review";
import { useEffect, useRef } from "react";
import { Alert, Platform } from "react-native";

const STORAGE_KEY = "qoinwealth.ratingPrompt.v1";
const MIN_PARENT_OPENS = 3;
const MIN_AGE_MS = 3 * 24 * 60 * 60 * 1000;
const PROMPT_COOLDOWN_MS = 30 * 24 * 60 * 60 * 1000;

interface RatingPromptState {
  parentOpens: number;
  firstOpenedAt: number;
  lastPromptAt?: number;
  optedOut?: boolean;
}

function parseState(raw: string | null, now: number): RatingPromptState {
  if (raw) {
    try {
      const value = JSON.parse(raw) as Partial<RatingPromptState>;
      if (
        typeof value.parentOpens === "number" &&
        typeof value.firstOpenedAt === "number"
      ) {
        return {
          parentOpens: value.parentOpens,
          firstOpenedAt: value.firstOpenedAt,
          lastPromptAt:
            typeof value.lastPromptAt === "number"
              ? value.lastPromptAt
              : undefined,
          optedOut: value.optedOut === true,
        };
      }
    } catch {
      // Start a fresh prompt schedule if the saved value is invalid.
    }
  }

  return { parentOpens: 0, firstOpenedAt: now };
}

export function useParentRatingPrompt() {
  const checkedThisMount = useRef(false);

  useEffect(() => {
    if (
      checkedThisMount.current ||
      Platform.OS === "web" ||
      Constants.executionEnvironment === ExecutionEnvironment.StoreClient
    ) {
      return;
    }

    checkedThisMount.current = true;

    const checkPrompt = async () => {
      try {
        const now = Date.now();
        const saved = parseState(await AsyncStorage.getItem(STORAGE_KEY), now);
        const next: RatingPromptState = {
          ...saved,
          parentOpens: saved.parentOpens + 1,
        };
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));

        if (
          next.optedOut ||
          next.parentOpens < MIN_PARENT_OPENS ||
          now - next.firstOpenedAt < MIN_AGE_MS ||
          (next.lastPromptAt !== undefined &&
            now - next.lastPromptAt < PROMPT_COOLDOWN_MS) ||
          !(await StoreReview.hasAction())
        ) {
          return;
        }

        next.lastPromptAt = now;
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));

        Alert.alert(
          "Enjoying Qoin?",
          "Would you take a moment to rate the app? Your feedback helps us improve Qoin Wealth.",
          [
            {
              text: "Don't ask again",
              style: "destructive",
              onPress: () => {
                next.optedOut = true;
                void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
              },
            },
            { text: "Not now", style: "cancel" },
            {
              text: "Rate Qoin",
              onPress: () => {
                next.optedOut = true;
                void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
                void StoreReview.requestReview().catch((error) => {
                  console.warn("[StoreReview] Could not open rating flow:", error);
                });
              },
            },
          ],
          { cancelable: true },
        );
      } catch (error) {
        console.warn("[StoreReview] Could not check rating prompt:", error);
      }
    };

    void checkPrompt();
  }, []);
}
