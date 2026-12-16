import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import React from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Avatar } from "@/components/Avatar";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { EmptyState } from "@/components/EmptyState";
import { HeaderBar } from "@/components/HeaderBar";
import { formatMoney, useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import { getReadableTextColor } from "@/lib/color-contrast";
import { useReminders } from "@/hooks/useReminders";
import {
  TIER_AI_DAILY_LIMIT,
  TIER_CHILD_LIMIT,
  TIER_LABEL,
  useSubscription,
} from "@/lib/revenuecat";
import { shareQoin } from "@/lib/app-sharing";

const PRESET_TIMES = [
  { label: "8 AM", hour: 8, minute: 0 },
  { label: "3 PM", hour: 15, minute: 0 },
  { label: "5 PM", hour: 17, minute: 0 },
  { label: "7 PM", hour: 19, minute: 0 },
] as const;

export default function FamilyScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const isWeb = Platform.OS === "web";
  const app = useApp();
  const { tier, isSubscribed } = useSubscription();

  const childLimit = TIER_CHILD_LIMIT[tier];

  function handleAddChild() {
    if (app.children.length >= childLimit) {
      router.push("/paywall");
      return;
    }
    router.push("/child/new");
  }

  async function handleShareQoin() {
    const result = await shareQoin();
    if (result === "copied") {
      Alert.alert("Links copied", "Qoin's App Store and Google Play links are ready to share.");
    } else if (result === "failed") {
      Alert.alert("Could not share Qoin", "Please try again.");
    }
  }

  if (!app.ready || !app.setupComplete) return null;

  const isParent = app.mode === "parent";

  const confirmRemove = (childId: string, name: string) => {
    Alert.alert(
      "Remove child?",
      `${name} and all their assignments will be removed.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => app.removeChild(childId),
        },
      ],
    );
  };

  const confirmReset = () => {
    Alert.alert(
      "Reset everything?",
      "This will erase all children, tasks, balances, and settings.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => app.resetAll(),
        },
      ],
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <HeaderBar
        subtitle={isParent ? `Account · ${app.parent?.name}` : "Switch profile"}
        title="Family"
        rightIcon={isParent ? "user" : "lock"}
        rightLabel={isParent ? "Kid mode" : "Parent"}
        rightTone="muted"
        onRightPress={() => {
          if (isParent) {
            if (app.children.length === 0) {
              router.push("/child/new");
            } else if (app.children.length === 1) {
              app.switchToKid(app.children[0]!.id);
            }
          } else {
            router.push("/parent-gate");
          }
        }}
      />
      <ScrollView
        removeClippedSubviews={Platform.OS === "android" ? false : undefined}
        contentContainerStyle={{
          paddingTop: Platform.OS === "android" ? 8 : 0,
          paddingHorizontal: 20,
          paddingBottom: (isWeb ? 84 : 100) + insets.bottom,
          gap: 16,
        }}
      >
        <View style={{ gap: 8 }}>
          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 17,
              color: colors.foreground,
              paddingHorizontal: 4,
            }}
          >
            Children
          </Text>

          {app.children.length === 0 ? (
            <Card>
              <EmptyState
                icon="user-plus"
                title="No children yet"
                description="Add a child to start tracking lessons, tasks, and earnings."
              >
                {isParent ? (
                  <Button
                    label="Add a child"
                    onPress={handleAddChild}
                  />
                ) : null}
              </EmptyState>
            </Card>
          ) : (
            <View style={{ gap: 10 }}>
              {app.children.map((c) => {
                const childAssignments = app.getAssignmentsForChild(c.id);
                const completed = childAssignments.filter(
                  (a) => a.status === "completed",
                ).length;
                return (
                  <Card key={c.id}>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <Avatar name={c.name} color={c.color} size={50} />
                      <View style={{ flex: 1 }}>
                        <Text
                          style={{
                            fontFamily: "Inter_700Bold",
                            fontSize: 17,
                            color: colors.foreground,
                          }}
                        >
                          {c.name}
                        </Text>
                        <Text
                          style={{
                            fontFamily: "Inter_500Medium",
                            fontSize: 13,
                            color: colors.mutedForeground,
                          }}
                        >
                          {formatMoney(c.balanceCents)} · {completed} completed
                        </Text>
                      </View>
                    </View>

                    <View
                      style={{
                        flexDirection: "row",
                        gap: 8,
                        marginTop: 14,
                        flexWrap: "wrap",
                      }}
                    >
                      {isParent ? (
                        <>
                          <Button
                            label="Open as kid"
                            variant="primary"
                            iconLeft={
                              <Feather
                                name="play"
                                size={14}
                                color={colors.primaryForeground}
                              />
                            }
                            onPress={() => app.switchToKid(c.id)}
                            style={{ flex: 1, minWidth: 130 }}
                          />
                          <Button
                            label="Send link"
                            variant="secondary"
                            iconLeft={
                              <Feather
                                name="share-2"
                                size={14}
                                color={colors.secondaryForeground}
                              />
                            }
                            onPress={() => router.push(`/invite/${c.id}`)}
                            style={{ flex: 1, minWidth: 130 }}
                          />
                          <Button
                            label="Details"
                            variant="secondary"
                            onPress={() => router.push(`/child/${c.id}`)}
                            style={{ flex: 1, minWidth: 130 }}
                          />
                        </>
                      ) : (
                        <Button
                          label={
                            app.currentChildId === c.id
                              ? "Currently you"
                              : `Switch to ${c.name.split(" ")[0]}`
                          }
                          variant={
                            app.currentChildId === c.id ? "secondary" : "primary"
                          }
                          onPress={() => app.switchToKid(c.id)}
                          disabled={app.currentChildId === c.id}
                        />
                      )}
                    </View>
                    {isParent ? (
                      <Pressable
                        onPress={() => confirmRemove(c.id, c.name)}
                        style={{
                          alignSelf: "flex-end",
                          paddingHorizontal: 12,
                          paddingVertical: 12,
                          minHeight: 44,
                          justifyContent: "center",
                        }}
                        accessibilityRole="button"
                      >
                        <Text
                          style={{
                            fontFamily: "Inter_500Medium",
                            fontSize: 13,
                            color: colors.destructive,
                          }}
                        >
                          Remove child
                        </Text>
                      </Pressable>
                    ) : null}
                  </Card>
                );
              })}
              {isParent ? (
                <Button
                  label="Add another child"
                  variant="secondary"
                  iconLeft={
                    <Feather name="plus" size={16} color={colors.secondaryForeground} />
                  }
                  onPress={handleAddChild}
                  style={{ marginTop: 8 }}
                />
              ) : null}
            </View>
          )}
        </View>

        {isParent ? (
          <View style={{ gap: 8 }}>
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 17,
                color: colors.foreground,
                paddingHorizontal: 4,
              }}
            >
              Settings
            </Text>
            <Card>
              <View style={{ gap: 14 }}>
                <SettingRow
                  icon="user"
                  label="Parent name"
                  value={app.parent?.name ?? ""}
                />
                <View
                  style={{
                    height: 1,
                    backgroundColor: colors.border,
                  }}
                />
                <SettingRow
                  icon="key"
                  label="Parent PIN"
                  value="••••"
                />
              </View>
            </Card>
            <Card>
              <Pressable
                onPress={() => router.push("/paywall")}
                style={{ flexDirection: "row", alignItems: "center", gap: 14 }}
              >
                <View
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    backgroundColor: colors.achievementMuted,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Feather name="star" size={18} color={colors.achievement} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontFamily: "Inter_600SemiBold",
                      fontSize: 15,
                      color: colors.foreground,
                    }}
                  >
                    {isSubscribed
                      ? `${TIER_LABEL[tier]} plan · manage`
                      : "Upgrade your plan"}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 12,
                      color: colors.mutedForeground,
                    }}
                  >
                    {isSubscribed
                      ? `${childLimit === Infinity ? "Unlimited" : `Up to ${childLimit}`} children · ${TIER_AI_DAILY_LIMIT[tier]} AI/day`
                      : "Add more children & unlock AI lessons"}
                  </Text>
                </View>
                <Feather
                  name="chevron-right"
                  size={18}
                  color={colors.mutedForeground}
                />
              </Pressable>
            </Card>
            <RemindersCard />
            <Card>
              <Pressable
                testID="share-qoin"
                accessibilityRole="button"
                accessibilityLabel="Share Qoin app"
                onPress={() => void handleShareQoin()}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 14,
                  minHeight: 64,
                }}
              >
                <View
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    backgroundColor: colors.muted,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Feather name="share-2" size={18} color={colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontFamily: "Inter_600SemiBold",
                      fontSize: 15,
                      color: colors.foreground,
                    }}
                  >
                    Share Qoin
                  </Text>
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 12,
                      color: colors.mutedForeground,
                    }}
                  >
                    Tell friends about the app
                  </Text>
                </View>
                <Feather
                  name="chevron-right"
                  size={18}
                  color={colors.mutedForeground}
                />
              </Pressable>
            </Card>
            <Card>
              <Pressable
                onPress={() => WebBrowser.openBrowserAsync("https://qoinapp.com/privacy")}
                style={{ flexDirection: "row", alignItems: "center", gap: 14 }}
              >
                <View
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    backgroundColor: colors.muted,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Feather name="shield" size={18} color={colors.mutedForeground} />
                </View>
                <Text
                  style={{
                    flex: 1,
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 15,
                    color: colors.foreground,
                  }}
                >
                  Privacy Policy
                </Text>
                <Feather name="external-link" size={16} color={colors.mutedForeground} />
              </Pressable>
              <View style={{ height: 1, backgroundColor: colors.border }} />
              <Pressable
                onPress={() => WebBrowser.openBrowserAsync("https://qoinapp.com/terms")}
                style={{ flexDirection: "row", alignItems: "center", gap: 14 }}
              >
                <View
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    backgroundColor: colors.muted,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Feather name="file-text" size={18} color={colors.mutedForeground} />
                </View>
                <Text
                  style={{
                    flex: 1,
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 15,
                    color: colors.foreground,
                  }}
                >
                  Terms of Service
                </Text>
                <Feather name="external-link" size={16} color={colors.mutedForeground} />
              </Pressable>
            </Card>
            <Pressable
              onPress={confirmReset}
              style={{
                alignSelf: "center",
                paddingHorizontal: 16,
                paddingVertical: 14,
                minHeight: 44,
                justifyContent: "center",
              }}
              accessibilityRole="button"
            >
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 14,
                  color: colors.destructive,
                }}
              >
                Reset all data
              </Text>
            </Pressable>
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}

function RemindersCard() {
  const colors = useColors();
  const app = useApp();
  const reminders = useReminders();

  const isWeb = Platform.OS === "web";

  const handleToggle = async (value: boolean) => {
    if (value) {
      const ok = await reminders.enableReminder(app.reminderHour, app.reminderMinute);
      if (!ok) {
        Alert.alert(
          "Permission needed",
          "Allow notifications in your device settings so we can remind you daily.",
        );
      }
    } else {
      await reminders.disableReminder();
    }
  };

  const activePreset = PRESET_TIMES.find(
    (p) => p.hour === app.reminderHour && p.minute === app.reminderMinute,
  );

  return (
    <Card>
      <View style={{ gap: 14 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
          }}
        >
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 12,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: colors.muted,
            }}
          >
            <Feather name="bell" size={16} color={colors.foreground} />
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 14,
                color: colors.foreground,
              }}
            >
              Daily reminder
            </Text>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 12,
                color: colors.mutedForeground,
              }}
            >
              {isWeb
                ? "Available on mobile only"
                : app.reminderEnabled
                  ? `Notifying at ${activePreset?.label ?? `${app.reminderHour}:00`}`
                  : "Off"}
            </Text>
          </View>
          {!isWeb ? (
            <Switch
              value={app.reminderEnabled}
              onValueChange={handleToggle}
              trackColor={{ true: colors.primary, false: colors.muted }}
              thumbColor={
                app.reminderEnabled
                  ? getReadableTextColor(colors.primary)
                  : colors.foreground
              }
            />
          ) : null}
        </View>

        {app.reminderEnabled && !isWeb ? (
          <>
            <View style={{ height: 1, backgroundColor: colors.border }} />
            <View>
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 12,
                  color: colors.mutedForeground,
                  marginBottom: 10,
                }}
              >
                Remind at
              </Text>
              <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
                {PRESET_TIMES.map((preset) => {
                  const active =
                    preset.hour === app.reminderHour &&
                    preset.minute === app.reminderMinute;
                  return (
                    <Pressable
                      key={preset.label}
                      onPress={() =>
                        reminders.changeTime(preset.hour, preset.minute)
                      }
                      style={({ pressed }) => ({
                        paddingHorizontal: 16,
                        paddingVertical: 12,
                        minHeight: 44,
                        borderRadius: 12,
                        backgroundColor: active
                          ? colors.foreground
                          : colors.muted,
                        opacity: pressed ? 0.75 : 1,
                        alignItems: "center",
                        justifyContent: "center",
                      })}
                      accessibilityRole="button"
                    >
                      <Text
                        style={{
                          fontFamily: "Inter_700Bold",
                          fontSize: 13,
                          color: active ? colors.background : colors.foreground,
                        }}
                      >
                        {preset.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </>
        ) : null}
      </View>
    </Card>
  );
}

function SettingRow({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value: string;
}) {
  const colors = useColors();
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
      }}
    >
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: 12,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: colors.muted,
        }}
      >
        <Feather name={icon} size={16} color={colors.foreground} />
      </View>
      <Text
        style={{
          flex: 1,
          fontFamily: "Inter_500Medium",
          fontSize: 14,
          color: colors.mutedForeground,
        }}
      >
        {label}
      </Text>
      <Text
        style={{
          fontFamily: "Inter_600SemiBold",
          fontSize: 14,
          color: colors.foreground,
        }}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({});
