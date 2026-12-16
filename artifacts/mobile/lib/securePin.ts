import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const PIN_KEY = "qoinwealth.parent_pin";
const LOCKOUT_KEY = "qoinwealth.pin_lockout.v2";

const MAX_FAILURES = 5;
const LOCKOUT_DURATIONS_MS = [30_000, 60_000, 120_000, 300_000];

export interface LockoutState {
  failures: number;
  lockedUntil: number;
  lockoutRound: number;
}

const EMPTY: LockoutState = { failures: 0, lockedUntil: 0, lockoutRound: 0 };

// ── PIN storage ──────────────────────────────────────────────────────────────

export async function storePin(pin: string): Promise<void> {
  if (Platform.OS === "web") return;
  try {
    await SecureStore.setItemAsync(PIN_KEY, pin);
  } catch {
    // Silently fail — will fall back to AppState pin
  }
}

export async function getStoredPin(): Promise<string | null> {
  if (Platform.OS === "web") return null;
  try {
    return await SecureStore.getItemAsync(PIN_KEY);
  } catch {
    return null;
  }
}

// ── Lockout state (SecureStore so kids cannot clear it via storage tools) ────

async function readLockout(): Promise<LockoutState> {
  if (Platform.OS === "web") return EMPTY;
  try {
    const raw = await SecureStore.getItemAsync(LOCKOUT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LockoutState>;
      return {
        failures: parsed.failures ?? 0,
        lockedUntil: parsed.lockedUntil ?? 0,
        lockoutRound: parsed.lockoutRound ?? 0,
      };
    }
  } catch {}
  return EMPTY;
}

async function writeLockout(state: LockoutState): Promise<void> {
  if (Platform.OS === "web") return;
  try {
    await SecureStore.setItemAsync(LOCKOUT_KEY, JSON.stringify(state));
  } catch {}
}

export async function getLockoutState(): Promise<LockoutState> {
  return readLockout();
}

export async function recordPinFailure(): Promise<LockoutState> {
  const state = await readLockout();
  const failures = state.failures + 1;
  if (failures >= MAX_FAILURES) {
    const round = state.lockoutRound;
    const durationMs =
      LOCKOUT_DURATIONS_MS[Math.min(round, LOCKOUT_DURATIONS_MS.length - 1)];
    const next: LockoutState = {
      failures: 0,
      lockedUntil: Date.now() + durationMs,
      lockoutRound: round + 1,
    };
    await writeLockout(next);
    return next;
  }
  const next: LockoutState = {
    failures,
    lockedUntil: state.lockedUntil,
    lockoutRound: state.lockoutRound,
  };
  await writeLockout(next);
  return next;
}

export async function resetLockout(): Promise<void> {
  if (Platform.OS === "web") return;
  try {
    await SecureStore.deleteItemAsync(LOCKOUT_KEY);
  } catch {}
}

export function isLocked(state: LockoutState): boolean {
  return Date.now() < state.lockedUntil;
}

export function remainingLockoutMs(state: LockoutState): number {
  if (!isLocked(state)) return 0;
  return Math.max(0, state.lockedUntil - Date.now());
}
