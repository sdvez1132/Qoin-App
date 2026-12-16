import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function requestNotificationPermissions(): Promise<boolean> {
  if (Platform.OS === "web") return false;
  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === "granted") return true;
  const { status } = await Notifications.requestPermissionsAsync();
  return status === "granted";
}

async function send(
  title: string,
  body: string,
  delayMs = 0,
): Promise<void> {
  if (Platform.OS === "web") return;
  try {
    await Notifications.scheduleNotificationAsync({
      content: { title, body, sound: true },
      trigger: delayMs > 0 ? { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: delayMs / 1000, repeats: false } : null,
    });
  } catch {
    // best-effort — never throw
  }
}

export function notifyChoreSubmitted(
  choreTitle: string,
  childName: string,
): void {
  send(
    "Task ready for review",
    `${childName} finished "${choreTitle}" — tap to approve or reject.`,
  );
}

export function notifyChoreApproved(
  choreTitle: string,
  rewardCents: number,
  childName: string,
): void {
  const dollars = (rewardCents / 100).toFixed(2);
  send(
    "Task approved! 🎉",
    `${childName} earned $${dollars} for "${choreTitle}". Great work!`,
  );
}

export function notifyChoreRejected(
  choreTitle: string,
  childName: string,
): void {
  send(
    "Task needs another try",
    `${childName}, your parent asked you to redo "${choreTitle}".`,
  );
}

export function notifyCashPayment(
  childName: string,
  amountCents: number,
): void {
  const dollars = (amountCents / 100).toFixed(2);
  send(
    "Your parent paid you in cash 💵",
    `${childName}, your parent handed you $${dollars} in cash. Your balance has been updated.`,
  );
}

export function notifyAllowanceDeposited(
  childName: string,
  amountCents: number,
): void {
  const dollars = (amountCents / 100).toFixed(2);
  send(
    "Allowance deposited! 💰",
    `${childName} received their $${dollars} allowance.`,
  );
}
