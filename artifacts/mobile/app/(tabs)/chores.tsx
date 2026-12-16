import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Avatar } from "@/components/Avatar";
import { Card } from "@/components/Card";
import { EmptyState } from "@/components/EmptyState";
import { HeaderBar } from "@/components/HeaderBar";
import { RewardEditor } from "@/components/RewardEditor";
import { PREFILLED_CHORES, getPrefilledChore } from "@/constants/data";
import { Assignment, CustomChore, RecurringCadence, formatMoney, useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

type Tab = "library" | "active" | "custom";

export default function ChoresScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const isWeb = Platform.OS === "web";
  const app = useApp();

  const [tab, setTab] = useState<Tab>("library");

  if (!app.ready || !app.setupComplete) return null;

  const isParent = app.mode === "parent";

  if (!isParent) {
    return <KidChoresView />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <HeaderBar
        subtitle="Task manager"
        title="Tasks"
        rightLabel="New"
        rightIcon="plus"
        onRightPress={() => router.push("/chore/new")}
      />
      <ScrollView
        removeClippedSubviews={Platform.OS === "android" ? false : undefined}
        contentContainerStyle={{
          paddingTop: Platform.OS === "android" ? 8 : 0,
          paddingHorizontal: 20,
          paddingBottom: (isWeb ? 84 : 100) + insets.bottom,
          gap: 14,
        }}
      >
        <View style={{ flexDirection: "row", gap: 8 }}>
          <TabButton
            label="Library"
            active={tab === "library"}
            onPress={() => setTab("library")}
          />
          <TabButton
            label="Active"
            active={tab === "active"}
            onPress={() => setTab("active")}
          />
          <TabButton
            label="Custom"
            active={tab === "custom"}
            onPress={() => setTab("custom")}
          />
        </View>

        {tab === "library" ? <LibraryView /> : null}
        {tab === "active" ? <ActiveView /> : null}
        {tab === "custom" ? <CustomView /> : null}
      </ScrollView>
    </View>
  );
}

function TabButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          flex: 1,
          paddingVertical: 10,
          minHeight: 44,
          borderRadius: 14,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: active ? colors.foreground : colors.card,
          borderWidth: 1,
          borderColor: active ? colors.foreground : colors.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
      accessibilityRole="button"
    >
      <Text
        style={{
          fontFamily: "Inter_600SemiBold",
          fontSize: 14,
          color: active ? colors.background : colors.foreground,
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function LibraryView() {
  const colors = useColors();
  const app = useApp();

  return (
    <View style={{ gap: 10 }}>
      {PREFILLED_CHORES.map((c) => {
        const assigned = app.children.filter((ch) =>
          app.assignments.some(
            (a) =>
              a.type === "chore" &&
              a.refId === c.id &&
              a.childId === ch.id &&
              a.status !== "completed",
          ),
        );
        return (
          <ChoreLibraryRow
            key={c.id}
            iconName={c.iconName}
            title={c.title}
            category={c.category}
            rewardCents={c.suggestedRewardCents}
            assignedAvatars={assigned.map((c) => ({ name: c.name, color: c.color }))}
            onAssign={(childId, rewardCents, cadence) =>
              app.assignChore(c.id, "library", childId, rewardCents, cadence)
            }
          />
        );
      })}
    </View>
  );
}

function CustomView() {
  const colors = useColors();
  const app = useApp();
  const router = useRouter();

  if (app.customChores.length === 0) {
    return (
      <Card>
        <EmptyState
          icon="plus-circle"
          title="No custom tasks yet"
          description="Create tasks that fit your home — like piano practice or feeding the fish."
        />
      </Card>
    );
  }

  return (
    <View style={{ gap: 10 }}>
      {app.customChores.map((c) => {
        const assigned = app.children.filter((ch) =>
          app.assignments.some(
            (a) =>
              a.type === "chore" &&
              a.refId === c.id &&
              a.childId === ch.id &&
              a.status !== "completed",
          ),
        );
        return (
          <View key={c.id} style={{ gap: 6 }}>
            <ChoreLibraryRow
              iconName={c.iconName}
              title={c.title}
              category="Custom"
              rewardCents={c.suggestedRewardCents}
              assignedAvatars={assigned.map((c) => ({ name: c.name, color: c.color }))}
              onAssign={(childId, rewardCents, cadence) =>
                app.assignChore(c.id, "custom", childId, rewardCents, cadence)
              }
            />
            <Pressable
              onPress={() => app.removeCustomChore(c.id)}
              style={{ alignSelf: "flex-end", paddingHorizontal: 12, paddingVertical: 12, minHeight: 44, justifyContent: "center" }}
              accessibilityRole="button"
            >
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 12,
                  color: colors.destructive,
                }}
              >
                Delete chore
              </Text>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

function ActiveView() {
  const colors = useColors();
  const router = useRouter();
  const app = useApp();

  const active = app.assignments.filter(
    (a) => a.type === "chore" && a.status !== "completed",
  );

  if (active.length === 0) {
    return (
      <Card>
        <EmptyState
          icon="inbox"
          title="No active tasks"
          description="Assign tasks from the library to get going."
        />
      </Card>
    );
  }

  return (
    <View style={{ gap: 10 }}>
      {active.map((a) => {
        const child = app.getChild(a.childId);
        const chore =
          a.refSource === "library"
            ? getPrefilledChore(a.refId)
            : app.customChores.find((c) => c.id === a.refId);
        if (!child || !chore) return null;
        return (
          <Pressable key={a.id} onPress={() => router.push(`/chore/${a.id}`)}>
            <Card>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <Avatar name={child.name} color={child.color} size={42} />
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontFamily: "Inter_600SemiBold",
                      fontSize: 16,
                      color: colors.foreground,
                    }}
                  >
                    {chore.title}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "Inter_500Medium",
                      fontSize: 13,
                      color: colors.mutedForeground,
                    }}
                  >
                    {child.name} · {formatMoney(a.rewardCents)}
                  </Text>
                </View>
                <View
                  style={{
                    paddingHorizontal: 10,
                    paddingVertical: 5,
                    borderRadius: 999,
                    backgroundColor:
                      a.status === "submitted" ? colors.secondary : colors.muted,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Inter_600SemiBold",
                      fontSize: 11,
                      color:
                        a.status === "submitted"
                          ? colors.secondaryForeground
                          : colors.mutedForeground,
                      textTransform: "uppercase",
                      letterSpacing: 0.4,
                    }}
                  >
                    {a.status === "submitted" ? "Review" : "Waiting"}
                  </Text>
                </View>
              </View>
            </Card>
          </Pressable>
        );
      })}
    </View>
  );
}

function ChoreLibraryRow({
  iconName,
  title,
  category,
  rewardCents,
  assignedAvatars,
  onAssign,
}: {
  iconName: string;
  title: string;
  category: string;
  rewardCents: number;
  assignedAvatars: { name: string; color: string }[];
  onAssign: (childId: string, rewardCents: number, cadence: RecurringCadence) => void;
}) {
  const colors = useColors();
  const app = useApp();
  const [picking, setPicking] = useState(false);
  const [reward, setReward] = useState(rewardCents);
  const [cadence, setCadence] = useState<RecurringCadence>("none");

  React.useEffect(() => {
    setReward(rewardCents);
  }, [rewardCents]);

  return (
    <Card>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: colors.muted,
          }}
        >
          <Feather
            name={iconName as keyof typeof Feather.glyphMap}
            size={20}
            color={colors.foreground}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 15,
              color: colors.foreground,
            }}
          >
            {title}
          </Text>
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 12,
              color: colors.mutedForeground,
            }}
          >
            {category} · {formatMoney(rewardCents)}
          </Text>
        </View>
        <Pressable
          onPress={() => {
            if (app.children.length === 0) return;
            setPicking((p) => !p);
          }}
          style={({ pressed }) => [
            {
              paddingHorizontal: 14,
              paddingVertical: 10,
              minHeight: 44,
              borderRadius: 999,
              backgroundColor: colors.primary,
              opacity: pressed ? 0.85 : 1,
              justifyContent: "center",
              alignItems: "center",
            },
          ]}
          accessibilityRole="button"
        >
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 13,
              color: colors.primaryForeground,
            }}
          >
            {picking ? "Close" : "Assign"}
          </Text>
        </Pressable>
      </View>

      {assignedAvatars.length > 0 ? (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
            marginTop: 10,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 12,
              color: colors.mutedForeground,
            }}
          >
            Assigned to
          </Text>
          {assignedAvatars.map((a, i) => (
            <Avatar key={i} name={a.name} color={a.color} size={22} />
          ))}
        </View>
      ) : null}

      {picking && app.children.length > 0 ? (
        <View style={{ marginTop: 14, gap: 12 }}>
          <RewardEditor
            value={reward}
            onChange={setReward}
            label="Custom reward"
          />
          <View style={{ height: 1, backgroundColor: colors.border }} />
          <Text style={{ fontFamily: "Inter_600SemiBold", fontSize: 13, color: colors.foreground }}>
            Repeats
          </Text>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {(["none", "weekly", "daily"] as RecurringCadence[]).map((c) => (
              <Pressable
                key={c}
                onPress={() => setCadence(c)}
                style={{
                  flex: 1,
                  paddingVertical: 10,
                  minHeight: 44,
                  borderRadius: 10,
                  borderWidth: 1.5,
                  borderColor: cadence === c ? colors.primary : colors.border,
                  backgroundColor: cadence === c ? colors.primary + "18" : "transparent",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                accessibilityRole="button"
              >
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 12,
                    color: cadence === c ? colors.primary : colors.mutedForeground,
                    textTransform: "capitalize",
                  }}
                >
                  {c === "none" ? "Once" : c}
                </Text>
              </Pressable>
            ))}
          </View>
          <View style={{ height: 1, backgroundColor: colors.border }} />
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 13,
              color: colors.foreground,
            }}
          >
            Assign to
          </Text>
          {app.children.map((c) => (
            <Pressable
              key={c.id}
              onPress={() => {
                onAssign(c.id, reward, cadence);
                setPicking(false);
              }}
              style={({ pressed }) => [
                {
                  paddingVertical: 10,
                  paddingHorizontal: 12,
                  borderRadius: 12,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 10,
                  borderWidth: 1,
                  borderColor: colors.border,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Avatar name={c.name} color={c.color} size={28} />
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 14,
                  color: colors.foreground,
                  flex: 1,
                }}
              >
                {c.name}
              </Text>
              <Feather name="plus" size={16} color={colors.primary} />
            </Pressable>
          ))}
        </View>
      ) : null}

      {app.children.length === 0 ? (
        <Text
          style={{
            marginTop: 8,
            fontFamily: "Inter_500Medium",
            fontSize: 12,
            color: colors.mutedForeground,
          }}
        >
          Add a child to assign tasks
        </Text>
      ) : null}
    </Card>
  );
}

function KidChoresView() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const isWeb = Platform.OS === "web";
  const app = useApp();

  const child = app.currentChildId ? app.getChild(app.currentChildId) : null;
  if (!child) return null;

  const myChores = app
    .getAssignmentsForChild(child.id)
    .filter((a) => a.type === "chore");

  const todo = myChores.filter((a) => a.status === "assigned");
  const waiting = myChores.filter((a) => a.status === "submitted");
  const done = myChores.filter((a) => a.status === "completed");

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <HeaderBar subtitle={child.name.split(" ")[0]} title="Your tasks" />
      <ScrollView
        removeClippedSubviews={Platform.OS === "android" ? false : undefined}
        contentContainerStyle={{
          paddingTop: Platform.OS === "android" ? 8 : 0,
          paddingHorizontal: 20,
          paddingBottom: (isWeb ? 84 : 100) + insets.bottom,
          gap: 14,
        }}
      >
        <KidSection title="To do" items={todo} emptyText="Nothing to do — nice!" />
        <KidSection title="Waiting for approval" items={waiting} emptyText="No tasks waiting." />
        <KidSection title="Completed" items={done} emptyText="Finish tasks to see them here." />
      </ScrollView>
    </View>
  );
}

function KidSection({
  title,
  items,
  emptyText,
}: {
  title: string;
  items: Assignment[];
  emptyText: string;
}) {
  const colors = useColors();
  const router = useRouter();
  const app = useApp();

  return (
    <View style={{ gap: 8 }}>
      <Text
        style={{
          fontFamily: "Inter_700Bold",
          fontSize: 17,
          color: colors.foreground,
          paddingHorizontal: 4,
        }}
      >
        {title}
      </Text>
      {items.length === 0 ? (
        <Card>
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 14,
              color: colors.mutedForeground,
              textAlign: "center",
              paddingVertical: 8,
            }}
          >
            {emptyText}
          </Text>
        </Card>
      ) : (
        items.map((a) => {
          const chore =
            a.refSource === "library"
              ? getPrefilledChore(a.refId)
              : app.customChores.find((c: CustomChore) => c.id === a.refId);
          if (!chore) return null;
          return (
            <Pressable key={a.id} onPress={() => router.push(`/chore/${a.id}`)}>
              <Card>
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 12 }}
                >
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 14,
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: colors.muted,
                    }}
                  >
                    <Feather
                      name={chore.iconName as keyof typeof Feather.glyphMap}
                      size={20}
                      color={colors.foreground}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        fontFamily: "Inter_600SemiBold",
                        fontSize: 15,
                        color: colors.foreground,
                      }}
                    >
                      {chore.title}
                    </Text>
                    <Text
                      style={{
                        fontFamily: "Inter_500Medium",
                        fontSize: 12,
                        color: colors.mutedForeground,
                      }}
                    >
                      {formatMoney(a.rewardCents)}
                    </Text>
                  </View>
                  <Feather
                    name={
                      a.status === "completed"
                        ? "check-circle"
                        : a.status === "submitted"
                          ? "clock"
                          : "camera"
                    }
                    size={20}
                    color={
                      a.status === "completed"
                        ? colors.primary
                        : a.status === "submitted"
                          ? colors.accent
                          : colors.foreground
                    }
                  />
                </View>
              </Card>
            </Pressable>
          );
        })
      )}
    </View>
  );
}

const styles = StyleSheet.create({});
