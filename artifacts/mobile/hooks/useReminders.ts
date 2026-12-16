import * as Notifications from "expo-notifications";
import { useCallback, useEffect, useRef } from "react";
import { Platform } from "react-native";

import { useApp } from "@/context/AppContext";

// Note: setNotificationHandler is registered once in lib/notifications.ts
// which is imported by AppContext. Do not register it again here.

export function useReminders() {
  const app = useApp();
  const scheduledRef = useRef<boolean>(false);

  const isSupported = Platform.OS !== "web";

  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (!isSupported) return false;
    const { status: existing } = await Notifications.getPermissionsAsync();
    if (existing === "granted") return true;
    const { status } = await Notifications.requestPermissionsAsync();
    return status === "granted";
  }, [isSupported]);

  const scheduleDaily = useCallback(
    async (hour: number, minute: number): Promise<void> => {
      if (!isSupported) return;
      await Notifications.cancelAllScheduledNotificationsAsync();
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Time to learn!",
          body: "Your kids have lessons waiting. Open the app to check in.",
          sound: true,
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          hour,
          minute,
        },
      });
    },
    [isSupported],
  );

  const cancelReminder = useCallback(async (): Promise<void> => {
    if (!isSupported) return;
    await Notifications.cancelAllScheduledNotificationsAsync();
  }, [isSupported]);

  const enableReminder = useCallback(
    async (hour: number, minute: number): Promise<boolean> => {
      const granted = await requestPermission();
      if (!granted) return false;
      await scheduleDaily(hour, minute);
      app.setReminder(true, hour, minute);
      return true;
    },
    [requestPermission, scheduleDaily, app],
  );

  const disableReminder = useCallback(async (): Promise<void> => {
    await cancelReminder();
    app.setReminder(false, app.reminderHour, app.reminderMinute);
  }, [cancelReminder, app]);

  const changeTime = useCallback(
    async (hour: number, minute: number): Promise<void> => {
      app.setReminder(true, hour, minute);
      if (app.reminderEnabled) {
        await scheduleDaily(hour, minute);
      }
    },
    [app, scheduleDaily],
  );

  useEffect(() => {
    if (!isSupported) return;
    if (!scheduledRef.current && app.ready && app.reminderEnabled) {
      scheduledRef.current = true;
      scheduleDaily(app.reminderHour, app.reminderMinute).catch(() => {});
    }
  }, [app.ready, app.reminderEnabled, app.reminderHour, app.reminderMinute, isSupported, scheduleDaily]);

  return {
    isSupported,
    enableReminder,
    disableReminder,
    changeTime,
  };
}
