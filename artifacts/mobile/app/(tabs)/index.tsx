import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React, { useMemo } from "react";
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
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { EmptyState } from "@/components/EmptyState";
import { HeaderBar } from "@/components/HeaderBar";
import { LESSONS, getPrefilledChore } from "@/constants/data";
import {
  Assignment,
  LESSONS_PER_LEVEL,
  MAX_LEVEL,
  formatMoney,
  useApp,
} from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import { getReadableTextColor } from "@/lib/color-contrast";
import { useParentRatingPrompt } from "@/hooks/useParentRatingPrompt";

export default function HomeScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const app = useApp();

  React.useEffect(() => {
    if (!app.ready) return;
    if (!app.setupComplete) {
      router.replace("/setup");
    }
  }, [app.ready, app.setupComplete, router]);

  if (!app.ready || !app.setupComplete) return null;

  return app.mode === "parent" ? (
    <ParentHome />
  ) : (
    <KidHome />
  );
}

function ParentHome() {
  const colors = useColors();
  const router = useRouter();
  const app = useApp();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  useParentRatingPrompt();

  const pendingApprovals = useMemo(
    () =>
      app.assignments.filter(
        (a) => a.type === "chore" && a.status === "submitted",
      ),
    [app.assignments],
  );

  const recentlyCompleted = useMemo(
    () =>
      [...app.assignments]
        .filter((a) => a.status === "completed" && !a.isCashPayment)
        .sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0))
        .slice(0, 5),
    [app.assignments],
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <HeaderBar
        subtitle={`Welcome back, ${app.parent?.name ?? ""}`}
        title="Family Dashboard"
        rightLabel="Kid mode"
        rightIcon="user"
        rightTone="muted"
        onRightPress={() => {
          if (app.children.length === 0) {
            router.push("/child/new");
          } else if (app.children.length === 1) {
            app.switchToKid(app.children[0]!.id);
          } else {
            router.push("/(tabs)/family");
          }
        }}
      />
      <ScrollView
        removeClippedSubviews={Platform.OS === "android" ? false : undefined}
        contentContainerStyle={{
          paddingTop: Platform.OS === "android" ? 8 : 0,
          paddingHorizontal: 20,
          paddingBottom: (isWeb ? 84 : 100) + insets.bottom,
          gap: 18,
        }}
      >
        <SummaryCards />

        {pendingApprovals.length > 0 ? (
          <View style={{ gap: 10 }}>
            <SectionTitle
              title="Needs your approval"
              actionLabel={null}
            />
            {pendingApprovals.map((a) => (
              <ApprovalCard key={a.id} assignment={a} />
            ))}
          </View>
        ) : null}

        <View style={{ gap: 10 }}>
          <SectionTitle
            title="Children"
            actionLabel="Add"
            onAction={() => router.push("/child/new")}
          />
          {app.children.length === 0 ? (
            <Card>
              <EmptyState
                icon="user-plus"
                title="No children yet"
                description="Add your first child to start assigning lessons and tasks."
              >
                <Button
                  label="Add a child"
                  onPress={() => router.push("/child/new")}
                />
              </EmptyState>
            </Card>
          ) : (
            <View style={{ gap: 10 }}>
              {app.children.map((c) => (
                <ChildSummary
                  key={c.id}
                  childId={c.id}
                  onPress={() => router.push(`/child/${c.id}`)}
                />
              ))}
            </View>
          )}
        </View>

        <View style={{ gap: 10 }}>
          <SectionTitle title="Quick actions" actionLabel={null} />
          <View style={{ flexDirection: "row", gap: 10 }}>
            <QuickAction
              icon="book-open"
              label="Browse lessons"
              onPress={() => router.push("/(tabs)/learn")}
              iconBg={colors.lessonMuted}
              iconColor={colors.lesson}
            />
            <QuickAction
              icon="check-square"
              label="Manage tasks"
              onPress={() => router.push("/(tabs)/chores")}
              iconBg={colors.choreMuted}
              iconColor={colors.chore}
            />
          </View>
        </View>

        {recentlyCompleted.length > 0 ? (
          <View style={{ gap: 10 }}>
            <SectionTitle title="Recent activity" actionLabel={null} />
            {recentlyCompleted.map((a) => (
              <ActivityRow key={a.id} a={a} />
            ))}
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}

function KidHome() {
  const colors = useColors();
  const router = useRouter();
  const app = useApp();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";

  const child = app.currentChildId ? app.getChild(app.currentChildId) : null;

  React.useEffect(() => {
    if (!child) {
      app.setMode("parent");
    }
  }, [child, app]);

  if (!child) return null;

  const myAssignments = app.getAssignmentsForChild(child.id);
  const todoLessons = myAssignments.filter(
    (a) => a.type === "lesson" && a.status === "assigned",
  );
  const todoChores = myAssignments.filter(
    (a) => a.type === "chore" && a.status === "assigned",
  );
  const submittedChores = myAssignments.filter(
    (a) => a.type === "chore" && a.status === "submitted",
  );
  const completedThisWeek = myAssignments
    .filter((a) => a.status === "completed" && !a.isCashPayment && a.rewardCents > 0)
    .reduce((sum, a) => sum + a.rewardCents, 0);
  const childTextColor = getReadableTextColor(child.color);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <HeaderBar
        subtitle={`Hi ${child.name.split(" ")[0] ?? child.name}`}
        title="Your money"
        rightIcon="lock"
        rightLabel="Parent"
        rightTone="muted"
        onRightPress={() => router.push("/parent-gate")}
      />
      <ScrollView
        removeClippedSubviews={Platform.OS === "android" ? false : undefined}
        contentContainerStyle={{
          paddingTop: Platform.OS === "android" ? 8 : 0,
          paddingHorizontal: 20,
          paddingBottom: (isWeb ? 84 : 100) + insets.bottom,
          gap: 18,
        }}
      >
        <Card padded={false}>
          <View
            style={[styles.balanceCard, { backgroundColor: child.color }]}
          >
            <Text style={[styles.balanceLabel, { color: childTextColor }]}>
              Your savings
            </Text>
            <Text style={[styles.balanceAmount, { color: childTextColor }]}>
              {formatMoney(child.balanceCents)}
            </Text>
            <View style={styles.balanceRow}>
              <Feather name="trending-up" size={14} color={childTextColor} />
              <Text style={[styles.balanceCaption, { color: childTextColor }]}>
                {formatMoney(completedThisWeek)} earned all-time
              </Text>
            </View>
            <View style={styles.levelRow}>
              <Text style={[styles.levelLabel, { color: childTextColor }]}>
                Level {child.level}
              </Text>
              <View style={styles.levelDots}>
                {Array.from({ length: LESSONS_PER_LEVEL }).map((_, i) => (
                  <View
                    key={i}
                    style={[
                      styles.levelDot,
                      {
                        backgroundColor:
                          i < child.levelProgress
                            ? childTextColor
                            : `${childTextColor}4D`,
                      },
                    ]}
                  />
                ))}
              </View>
              {child.level >= MAX_LEVEL ? (
                <Text style={[styles.levelLabel, { color: childTextColor }]}>
                  Max!
                </Text>
              ) : (
                <Text style={[styles.levelCaption, { color: childTextColor }]}>
                  {child.levelProgress}/{LESSONS_PER_LEVEL}
                </Text>
              )}
            </View>
          </View>
        </Card>

        <GoalCard childId={child.id} />

        {submittedChores.length > 0 ? (
          <Card>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <View
                style={[
                  styles.iconChip,
                  { backgroundColor: colors.secondary },
                ]}
              >
                <Feather name="clock" size={18} color={colors.secondaryForeground} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.cardTitle, { color: colors.foreground }]}>
                  {submittedChores.length} task{submittedChores.length === 1 ? "" : "s"} waiting
                </Text>
                <Text
                  style={[styles.cardSub, { color: colors.mutedForeground }]}
                >
                  A grown-up will check your photo soon
                </Text>
              </View>
            </View>
          </Card>
        ) : null}

        <View style={{ gap: 10 }}>
          <SectionTitle
            title="Lessons to do"
            actionLabel={todoLessons.length > 0 ? `${todoLessons.length}` : null}
          />
          {todoLessons.length === 0 ? (
            <Card>
              <EmptyState
                icon="book-open"
                title="Nothing assigned yet"
                description="Ask a grown-up to pick a lesson for you."
              />
            </Card>
          ) : (
            todoLessons.map((a) => {
              const lesson = app.findLesson(a.refId);
              if (!lesson) return null;
              return (
                <Pressable
                  key={a.id}
                  onPress={() => router.push(`/lesson/${lesson.id}`)}
                >
                  <Card>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                      <View
                        style={[
                          styles.iconChip,
                          { backgroundColor: colors.lessonMuted },
                        ]}
                      >
                        <Feather
                          name={lesson.iconName as keyof typeof Feather.glyphMap}
                          size={20}
                          color={colors.lesson}
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text
                          style={[styles.cardTitle, { color: colors.foreground }]}
                        >
                          {lesson.title}
                        </Text>
                        <Text
                          style={[
                            styles.cardSub,
                            { color: colors.mutedForeground },
                          ]}
                        >
                          {lesson.durationMin} min · earn {formatMoney(a.rewardCents)}
                        </Text>
                      </View>
                      <View
                        style={{
                          backgroundColor: colors.lessonMuted,
                          borderRadius: 999,
                          paddingHorizontal: 12,
                          paddingVertical: 6,
                        }}
                      >
                        <Text
                          style={{
                            fontFamily: "Inter_700Bold",
                            fontSize: 12,
                            color: colors.lesson,
                          }}
                        >
                          Start
                        </Text>
                      </View>
                    </View>
                  </Card>
                </Pressable>
              );
            })
          )}
        </View>

        <View style={{ gap: 10 }}>
          <SectionTitle
            title="Tasks to do"
            actionLabel={todoChores.length > 0 ? `${todoChores.length}` : null}
          />
          {todoChores.length === 0 ? (
            <Card>
              <EmptyState
                icon="check-circle"
                title="All caught up"
                description="No tasks assigned right now."
              />
            </Card>
          ) : (
            todoChores.map((a) => {
              const chore =
                a.refSource === "library"
                  ? getPrefilledChore(a.refId)
                  : app.customChores.find((c) => c.id === a.refId);
              if (!chore) return null;
              return (
                <Pressable
                  key={a.id}
                  onPress={() => router.push(`/chore/${a.id}`)}
                >
                  <Card>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                      <View
                        style={[
                          styles.iconChip,
                          { backgroundColor: colors.choreMuted },
                        ]}
                      >
                        <Feather
                          name={chore.iconName as keyof typeof Feather.glyphMap}
                          size={20}
                          color={colors.chore}
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text
                          style={[styles.cardTitle, { color: colors.foreground }]}
                        >
                          {chore.title}
                        </Text>
                        <Text
                          style={[
                            styles.cardSub,
                            { color: colors.mutedForeground },
                          ]}
                        >
                          Earn {formatMoney(a.rewardCents)} when approved
                        </Text>
                      </View>
                      <View
                        style={{
                          backgroundColor: colors.choreMuted,
                          borderRadius: 999,
                          paddingHorizontal: 12,
                          paddingVertical: 6,
                        }}
                      >
                        <Text
                          style={{
                            fontFamily: "Inter_700Bold",
                            fontSize: 12,
                            color: colors.chore,
                          }}
                        >
                          Photo
                        </Text>
                      </View>
                    </View>
                  </Card>
                </Pressable>
              );
            })
          )}
        </View>
      </ScrollView>
    </View>
  );
}

function SummaryCards() {
  const colors = useColors();
  const app = useApp();

  const totalAssigned = app.assignments.filter((a) => a.status !== "completed").length;
  const totalCompleted = app.assignments.filter((a) => a.status === "completed").length;

  return (
    <View style={{ gap: 10 }}>
      <Card padded={false}>
        <View style={[styles.heroCard, { backgroundColor: colors.foreground }]}>
          <Text style={[styles.heroLabel]}>Total earned by family</Text>
          <Text style={styles.heroAmount}>
            {formatMoney(app.totalEarnedAllChildren)}
          </Text>
          <View style={styles.heroStatsRow}>
            <View style={styles.heroStat}>
              <Text style={styles.heroStatValue}>{app.children.length}</Text>
              <Text style={styles.heroStatLabel}>kids</Text>
            </View>
            <View style={styles.heroDivider} />
            <View style={styles.heroStat}>
              <Text style={styles.heroStatValue}>{totalCompleted}</Text>
              <Text style={styles.heroStatLabel}>completed</Text>
            </View>
            <View style={styles.heroDivider} />
            <View style={styles.heroStat}>
              <Text style={styles.heroStatValue}>{totalAssigned}</Text>
              <Text style={styles.heroStatLabel}>active</Text>
            </View>
          </View>
        </View>
      </Card>
    </View>
  );
}

function GoalCard({ childId }: { childId: string }) {
  const colors = useColors();
  const router = useRouter();
  const app = useApp();
  const child = app.getChild(childId);
  const goal = app.getWishlistGoal(childId);

  if (!child) return null;

  if (!goal) {
    return (
      <Pressable onPress={() => router.push("/goal")}>
        <Card>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View
              style={[
                styles.iconChip,
                { backgroundColor: colors.savingsMuted },
              ]}
            >
              <Feather name="star" size={20} color={colors.savings} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.cardTitle, { color: colors.foreground }]}>
                Set a savings goal
              </Text>
              <Text style={[styles.cardSub, { color: colors.mutedForeground }]}>
                What do you want to save up for?
              </Text>
            </View>
            <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
          </View>
        </Card>
      </Pressable>
    );
  }

  const progress = Math.min(1, child.balanceCents / goal.priceCents);
  const amountLeft = Math.max(0, goal.priceCents - child.balanceCents);
  const isReady = goal.status === "ready";

  const projection = useMemo(() => {
    if (isReady || amountLeft <= 0) return null;
    const WINDOW = 14 * 24 * 60 * 60 * 1000;
    const cutoff = Date.now() - WINDOW;
    const recentEarnings = app.assignments
      .filter(
        (a) =>
          a.childId === childId &&
          a.status === "completed" &&
          (a.completedAt ?? 0) > cutoff &&
          a.rewardCents > 0 &&
          !a.isCashPayment,
      )
      .reduce((sum, a) => sum + a.rewardCents, 0);
    const dailyRate = recentEarnings / 14;
    if (dailyRate < 1) return null;
    const daysLeft = Math.ceil(amountLeft / dailyRate);
    if (daysLeft > 365) return null;
    return daysLeft;
  }, [isReady, amountLeft, app.assignments, childId]);

  const milestones = [0.25, 0.5, 0.75];

  return (
    <Pressable onPress={() => router.push("/goal")}>
      <Card
        style={
          isReady
            ? {
                borderColor: colors.savings,
                borderWidth: 2,
              }
            : undefined
        }
      >
        <View style={{ gap: 12 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View
              style={[
                styles.iconChip,
                {
                  backgroundColor: isReady ? colors.savings : colors.savingsMuted,
                },
              ]}
            >
              <Feather
                name={isReady ? "check-circle" : "star"}
                size={20}
                color={isReady ? colors.savingsForeground : colors.savings}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.cardTitle, { color: colors.foreground }]}>
                {goal.title}
              </Text>
              <Text style={[styles.cardSub, { color: colors.mutedForeground }]}>
                {isReady
                  ? "Ask a parent to buy it for you!"
                  : `${formatMoney(amountLeft)} to go · goal: ${formatMoney(goal.priceCents)}`}
              </Text>
            </View>
            {isReady ? (
              <View
                style={{
                  backgroundColor: colors.savings,
                  borderRadius: 999,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_700Bold",
                    fontSize: 11,
                    color: colors.savingsForeground,
                  }}
                >
                  Ready!
                </Text>
              </View>
            ) : (
              <Text
                style={{
                  fontFamily: "Inter_700Bold",
                  fontSize: 14,
                  color: colors.savings,
                }}
              >
                {Math.round(progress * 100)}%
              </Text>
            )}
          </View>

          <View style={{ position: "relative" }}>
            <View
              style={{
                height: 8,
                borderRadius: 999,
                backgroundColor: colors.savingsMuted,
                overflow: "hidden",
              }}
            >
              <View
                style={{
                  width: `${Math.round(progress * 100)}%`,
                  height: "100%",
                  borderRadius: 999,
                  backgroundColor: colors.savings,
                }}
              />
            </View>
            {milestones.map((m) => (
              <View
                key={m}
                style={{
                  position: "absolute",
                  left: `${m * 100}%` as any,
                  top: 0,
                  width: 2,
                  height: 8,
                  backgroundColor:
                    progress >= m
                      ? "rgba(255,255,255,0.6)"
                      : colors.border,
                }}
              />
            ))}
          </View>

          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={{ fontFamily: "Inter_500Medium", fontSize: 12, color: colors.mutedForeground }}>
              {formatMoney(child.balanceCents)} saved
            </Text>
            {projection ? (
              <Text style={{ fontFamily: "Inter_600SemiBold", fontSize: 12, color: colors.savings }}>
                ~{projection} day{projection === 1 ? "" : "s"} to go
              </Text>
            ) : null}
            <Text style={{ fontFamily: "Inter_500Medium", fontSize: 12, color: colors.mutedForeground }}>
              {formatMoney(goal.priceCents)} goal
            </Text>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

function ChildSummary({
  childId,
  onPress,
}: {
  childId: string;
  onPress: () => void;
}) {
  const colors = useColors();
  const app = useApp();
  const child = app.getChild(childId);
  if (!child) return null;
  const childAssignments = app.getAssignmentsForChild(child.id);
  const active = childAssignments.filter((a) => a.status !== "completed").length;
  const completed = childAssignments.filter((a) => a.status === "completed").length;
  const goal = app.getWishlistGoal(childId);
  const goalReady = goal?.status === "ready";

  return (
    <Pressable onPress={onPress}>
      <Card>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
          <Avatar name={child.name} color={child.color} size={48} />
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Text style={[styles.cardTitle, { color: colors.foreground }]}>
                {child.name}
              </Text>
              <View
                style={{
                  backgroundColor: colors.achievementMuted,
                  borderRadius: 999,
                  paddingHorizontal: 8,
                  paddingVertical: 2,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_700Bold",
                    fontSize: 11,
                    color: colors.achievement,
                  }}
                >
                  Lv.{child.level}
                </Text>
              </View>
              {goalReady ? (
                <View
                  style={{
                    backgroundColor: colors.savings,
                    borderRadius: 999,
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Inter_700Bold",
                      fontSize: 11,
                      color: colors.savingsForeground,
                    }}
                  >
                    Goal ready
                  </Text>
                </View>
              ) : null}
            </View>
            <Text style={[styles.cardSub, { color: colors.mutedForeground }]}>
              {active} active · {completed} done
            </Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 18,
                color: colors.foreground,
              }}
            >
              {formatMoney(child.balanceCents)}
            </Text>
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 12,
                color: colors.mutedForeground,
              }}
            >
              balance
            </Text>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

function ApprovalCard({ assignment }: { assignment: Assignment }) {
  const colors = useColors();
  const app = useApp();
  const router = useRouter();
  const child = app.getChild(assignment.childId);
  const chore =
    assignment.refSource === "library"
      ? getPrefilledChore(assignment.refId)
      : app.customChores.find((c) => c.id === assignment.refId);

  return (
    <Pressable onPress={() => router.push(`/chore/${assignment.id}`)}>
      <Card>
        <View style={{ flexDirection: "row", gap: 12 }}>
          {assignment.photoUri ? (
            <Image
              source={{ uri: assignment.photoUri }}
              style={{ width: 56, height: 56, borderRadius: 14 }}
              contentFit="cover"
            />
          ) : (
            <View
              style={[
                styles.iconChip,
                { backgroundColor: colors.muted, width: 56, height: 56, borderRadius: 14 },
              ]}
            >
              <Feather name="image" size={22} color={colors.mutedForeground} />
            </View>
          )}
          <View style={{ flex: 1 }}>
            <Text style={[styles.cardTitle, { color: colors.foreground }]}>
              {chore?.title ?? "Task"}
            </Text>
            <Text style={[styles.cardSub, { color: colors.mutedForeground }]}>
              {child?.name} · {formatMoney(assignment.rewardCents)}
            </Text>
          </View>
          <View
            style={{
              backgroundColor: colors.secondary,
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 999,
              alignSelf: "center",
            }}
          >
            <Text
              style={{
                color: colors.secondaryForeground,
                fontFamily: "Inter_600SemiBold",
                fontSize: 12,
              }}
            >
              Review
            </Text>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

function ActivityRow({ a }: { a: Assignment }) {
  const colors = useColors();
  const app = useApp();
  const child = app.getChild(a.childId);
  const label =
    a.type === "lesson"
      ? (app.findLesson(a.refId)?.title ?? "Deleted lesson")
      : a.refSource === "library"
        ? (getPrefilledChore(a.refId)?.title ?? "Deleted task")
        : (app.customChores.find((c) => c.id === a.refId)?.title ?? "Deleted task");

  return (
    <Card>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <View
          style={[
            styles.iconChip,
            {
              backgroundColor: a.type === "lesson" ? colors.lessonMuted : colors.choreMuted,
            },
          ]}
        >
          <Feather
            name={a.type === "lesson" ? "book-open" : "check"}
            size={18}
            color={a.type === "lesson" ? colors.lesson : colors.chore}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>
            {label}
          </Text>
          <Text style={[styles.cardSub, { color: colors.mutedForeground }]}>
            {child?.name} · {a.type === "lesson" ? "Lesson" : "Task"}
          </Text>
        </View>
        <Text
          style={{
            color: colors.primary,
            fontFamily: "Inter_700Bold",
            fontSize: 16,
          }}
        >
          +{formatMoney(a.rewardCents)}
        </Text>
      </View>
    </Card>
  );
}

function SectionTitle({
  title,
  actionLabel,
  onAction,
}: {
  title: string;
  actionLabel: string | null;
  onAction?: () => void;
}) {
  const colors = useColors();
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 4,
      }}
    >
      <Text
        style={{
          fontSize: 17,
          fontFamily: "Inter_700Bold",
          color: colors.foreground,
        }}
      >
        {title}
      </Text>
      {actionLabel ? (
        <Pressable
          onPress={onAction}
          style={{ paddingVertical: 12, paddingHorizontal: 8, minHeight: 44, justifyContent: "center" }}
          accessibilityRole="button"
        >
          <Text
            style={{
              fontSize: 14,
              fontFamily: "Inter_600SemiBold",
              color: colors.primary,
            }}
          >
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

function QuickAction({
  icon,
  label,
  onPress,
  iconBg,
  iconColor,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  onPress: () => void;
  iconBg?: string;
  iconColor?: string;
}) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({ flex: 1, opacity: pressed ? 0.85 : 1 })}
    >
      <Card>
        <View style={{ alignItems: "flex-start", gap: 10 }}>
          <View
            style={[
              styles.iconChip,
              { backgroundColor: iconBg ?? colors.muted },
            ]}
          >
            <Feather name={icon} size={20} color={iconColor ?? colors.foreground} />
          </View>
          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 14,
              color: colors.foreground,
            }}
          >
            {label}
          </Text>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    padding: 22,
    borderRadius: 22,
  },
  heroLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
    color: "#A8C8B8",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  heroAmount: {
    fontFamily: "Inter_700Bold",
    fontSize: 42,
    color: "#FFFFFF",
    marginTop: 4,
    letterSpacing: -1.2,
  },
  heroStatsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
    gap: 16,
  },
  heroStat: {
    alignItems: "flex-start",
    gap: 2,
  },
  heroStatValue: {
    fontFamily: "Inter_700Bold",
    fontSize: 18,
    color: "#FFFFFF",
  },
  heroStatLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: "#A8C8B8",
  },
  heroDivider: {
    width: 1,
    height: 28,
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  balanceCard: {
    padding: 24,
    borderRadius: 22,
  },
  balanceLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
    color: "rgba(255,255,255,0.85)",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  balanceAmount: {
    fontFamily: "Inter_700Bold",
    fontSize: 48,
    color: "#FFFFFF",
    marginTop: 4,
    letterSpacing: -1.4,
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
  },
  balanceCaption: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
    color: "rgba(255,255,255,0.9)",
  },
  levelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.2)",
  },
  levelLabel: {
    fontFamily: "Inter_700Bold",
    fontSize: 12,
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },
  levelCaption: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: "rgba(255,255,255,0.75)",
  },
  levelDots: {
    flex: 1,
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
  },
  levelDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  cardTitle: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
    marginBottom: 2,
  },
  cardSub: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
  },
  iconChip: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
});
