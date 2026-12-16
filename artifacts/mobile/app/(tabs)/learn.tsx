import { Feather } from "@expo/vector-icons";
import { useGenerateLesson } from "@workspace/api-client-react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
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
import { LESSONS, Lesson } from "@/constants/data";
import {
  Child,
  LESSONS_PER_LEVEL,
  MAX_LEVEL,
  formatMoney,
  useApp,
} from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import { getReadableTextColor } from "@/lib/color-contrast";
import {
  TIER_AI_DAILY_LIMIT,
  useSubscription,
} from "@/lib/revenuecat";
import { useRcSession } from "@/lib/rcSession";
import {
  getDailyGenerationCount,
  incrementDailyGeneration,
} from "@/lib/dailyGenerations";

const CATEGORIES = ["All", "AI", "Basics", "Habits", "Planning"] as const;
const AGE_GROUPS = ["12-14", "14-16", "16-18"] as const;
type AgeGroup = (typeof AGE_GROUPS)[number];

const AGE_FOR_LEVEL: Record<number, number> = {
  1: 6,
  2: 8,
  3: 10,
  4: 12,
  5: 14,
};

export default function LearnScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const isWeb = Platform.OS === "web";
  const app = useApp();

  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [ageFilter, setAgeFilter] = useState<AgeGroup>("12-14");

  const apiDomain = process.env.EXPO_PUBLIC_DOMAIN;
  const { data: libraryData } = useQuery<Lesson[]>({
    queryKey: ["lesson-library"],
    queryFn: async () => {
      const base = apiDomain ? `https://${apiDomain}` : "";
      const res = await fetch(`${base}/api/lessons/library`);
      if (!res.ok) throw new Error("Failed to fetch lesson library");
      return res.json() as Promise<Lesson[]>;
    },
    staleTime: 1000 * 60 * 30,
    retry: 2,
  });

  useEffect(() => {
    if (libraryData) {
      app.setLibraryLessons(libraryData);
    }
  }, [libraryData]); // eslint-disable-line react-hooks/exhaustive-deps

  const prebuiltLessons = app.libraryLessons.length > 0
    ? app.libraryLessons
    : LESSONS;
  const allLessons: Lesson[] = useMemo(
    () => [...app.aiLessons, ...prebuiltLessons],
    [app.aiLessons, prebuiltLessons],
  );
  const ageGroupCounts = useMemo(
    () => ({
      "12-14": prebuiltLessons.filter((lesson) => lesson.ageGroup === "12-14").length,
      "14-16": prebuiltLessons.filter((lesson) => lesson.ageGroup === "14-16").length,
      "16-18": prebuiltLessons.filter((lesson) => lesson.ageGroup === "16-18").length,
    }),
    [prebuiltLessons],
  );

  const lessons = useMemo(() => {
    if (filter === "AI") return app.aiLessons;

    let base = allLessons.filter(
      (l) => !l.ageGroup || l.ageGroup === ageFilter,
    );

    if (filter !== "All") {
      base = base.filter((l) => l.category === filter);
    }

    return base;
  }, [filter, ageFilter, allLessons, app.aiLessons]);

  if (!app.ready || !app.setupComplete) return null;

  const isParent = app.mode === "parent";
  const child = app.currentChildId ? app.getChild(app.currentChildId) : null;
  const childTextColor = child
    ? getReadableTextColor(child.color)
    : colors.foreground;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <HeaderBar
        subtitle={isParent ? "Content library" : "Lessons"}
        title={isParent ? "Lessons" : "Learn & earn"}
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
        {!isParent && child ? (
          <Card padded={false}>
            <View
              style={[
                styles.balanceStrip,
                { backgroundColor: child.color },
              ]}
            >
              <Avatar
                name={child.name}
                color="rgba(255,255,255,0.2)"
                textColor={childTextColor}
                size={36}
              />
              <View style={{ flex: 1 }}>
                <Text style={[styles.stripName, { color: childTextColor }]}>
                  {child.name}
                </Text>
                <Text style={[styles.stripCaption, { color: childTextColor }]}>
                  Level {child.level} · {child.levelProgress}/{LESSONS_PER_LEVEL} to next
                </Text>
              </View>
              <Text style={[styles.stripBalance, { color: childTextColor }]}>
                {formatMoney(child.balanceCents)}
              </Text>
            </View>
          </Card>
        ) : null}

        {isParent && app.children.length > 0 ? (
          <Card>
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 16,
                color: colors.foreground,
                marginBottom: 4,
                letterSpacing: -0.3,
              }}
            >
              AI lessons for each kid
            </Text>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 13,
                color: colors.mutedForeground,
                marginBottom: 12,
                lineHeight: 18,
              }}
            >
              Generate a fresh lesson tailored to each child's current level.
            </Text>
            <View style={{ gap: 10 }}>
              {app.children.map((c) => (
                <GenerateRow key={c.id} child={c} />
              ))}
            </View>
          </Card>
        ) : null}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginHorizontal: -20 }}
          contentContainerStyle={{ gap: 8, paddingHorizontal: 20 }}
        >
          {CATEGORIES.map((cat) => {
            const active = cat === filter;
            return (
              <Pressable
                key={cat}
                onPress={() => setFilter(cat)}
                style={({ pressed }) => [
                  styles.chip,
                  {
                    backgroundColor: active ? colors.foreground : colors.card,
                    borderColor: active ? colors.foreground : colors.border,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    {
                      color: active
                        ? colors.background
                        : colors.foreground,
                    },
                  ]}
                >
                  {cat}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginHorizontal: -20 }}
          contentContainerStyle={{ gap: 8, paddingHorizontal: 20 }}
        >
          {AGE_GROUPS.map((ag) => {
            const active = ag === ageFilter;
            const accentColor =
              ag === "12-14"
                ? "#10B981"
                : ag === "14-16"
                  ? "#F59E0B"
                  : "#8B5CF6";
            return (
              <Pressable
                key={ag}
                onPress={() => setAgeFilter(ag)}
                style={({ pressed }) => [
                  styles.chip,
                  {
                    backgroundColor: active ? accentColor : colors.card,
                    borderColor: active ? accentColor : colors.border,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    {
                      color: active
                        ? getReadableTextColor(accentColor)
                        : accentColor,
                    },
                  ]}
                >
                  {`Ages ${ag} · ${ageGroupCounts[ag]}`}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {lessons.length === 0 ? (
          <Card>
            <EmptyState
              icon="search"
              title={filter === "AI" ? "No AI lessons yet" : "No lessons here"}
              description={
                filter === "AI"
                  ? "Generate one for a child above to get started."
                  : "Try a different category."
              }
            />
          </Card>
        ) : (
          lessons.map((l) => (
            <LessonCard
              key={l.id}
              lesson={l}
              isAi={app.aiLessons.some((x) => x.id === l.id)}
              onPress={() => router.push(`/lesson/${l.id}`)}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

function GenerateRow({ child }: { child: Child }) {
  const colors = useColors();
  const app = useApp();
  const router = useRouter();
  const { tier } = useSubscription();
  const { sessionToken, isLoading: sessionLoading, retrySession } = useRcSession();
  const generate = useGenerateLesson();

  const dailyLimit = TIER_AI_DAILY_LIMIT[tier];

  const [usedToday, setUsedToday] = useState<number | null>(null);

  const refreshCount = useCallback(async () => {
    const count = await getDailyGenerationCount(child.id);
    setUsedToday(count);
  }, [child.id]);

  useEffect(() => {
    refreshCount();
  }, [refreshCount]);

  const childLessonsCompleted = useMemo(
    () =>
      app.assignments
        .filter(
          (a) =>
            a.type === "lesson" &&
            a.childId === child.id &&
            a.status === "completed",
        )
        .map((a) => app.findLesson(a.refId)?.title)
        .filter((t): t is string => Boolean(t)),
    [app.assignments, app.findLesson, child.id],
  );

  const remaining = usedToday === null ? null : Math.max(0, dailyLimit - usedToday);

  const onPress = () => {
    if (generate.isPending) return;
    if (dailyLimit === 0) {
      router.push("/paywall");
      return;
    }
    if (remaining !== null && remaining <= 0) {
      Alert.alert(
        "Daily limit reached",
        `You can generate ${dailyLimit} AI lesson${dailyLimit === 1 ? "" : "s"} per child per day. Try again tomorrow or upgrade your plan.`,
        [
          { text: "Upgrade", onPress: () => router.push("/paywall") },
          { text: "OK", style: "cancel" },
        ],
      );
      return;
    }
    if (!sessionToken) {
      if (!sessionLoading) {
        void retrySession().then(({ isError }) => {
          if (isError) Alert.alert("Couldn’t verify subscription", "Check your connection or restore purchases, then try again.");
        });
      }
      return;
    }
    const level = Math.min(child.level, MAX_LEVEL);
    generate.mutate(
      {
        data: {
          sessionToken,
          childName: child.name,
          childAge: AGE_FOR_LEVEL[level] ?? 8,
          level,
          completedTitles: childLessonsCompleted.slice(-10),
          childId: child.id,
        },
      },
      {
        onSuccess: async (data) => {
          await incrementDailyGeneration(child.id);
          await refreshCount();
          const lesson = app.addAiLesson({
            title: data.title,
            summary: data.summary,
            body: data.body,
            durationMin: data.durationMin,
            category: data.category,
            rewardCents: data.suggestedRewardCents,
            iconName: "zap",
            quiz: data.quiz.map((q) => ({
              question: q.question,
              options: q.options,
              correctIndex: q.correctIndex,
            })),
          });
          app.assignLesson(lesson.id, child.id);
        },
        onError: (err) => {
          Alert.alert(
            "Could not generate lesson",
            err instanceof Error ? err.message : "Please try again.",
          );
        },
      },
    );
  };

  const buttonLabel = () => {
    if (generate.isPending) return "Writing…";
    if (dailyLimit === 0) return "AI (upgrade)";
    if (!sessionToken) return sessionLoading ? "Verifying…" : "Retry";
    if (remaining === null) return "Generate";
    return `Generate (${remaining} left)`;
  };

  const buttonDisabled = generate.isPending || usedToday === null || (sessionToken === null && dailyLimit > 0 && sessionLoading);
  const buttonMuted = dailyLimit === 0 || (remaining !== null && remaining <= 0);

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        paddingVertical: 6,
      }}
    >
      <Avatar name={child.name} color={child.color} size={36} />
      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontFamily: "Inter_700Bold",
            fontSize: 14,
            color: colors.foreground,
          }}
        >
          {child.name}
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 8,
              paddingVertical: 3,
              borderRadius: 999,
              backgroundColor: colors.secondary,
              gap: 4,
            }}
          >
            <Feather name="trending-up" size={11} color={colors.secondaryForeground} />
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 11,
                color: colors.secondaryForeground,
              }}
            >
              Level {child.level}
            </Text>
          </View>
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 11,
              color: colors.mutedForeground,
            }}
          >
            {child.level >= MAX_LEVEL
              ? "max level"
              : `${child.levelProgress}/${LESSONS_PER_LEVEL} to next`}
          </Text>
        </View>
      </View>
      <Pressable
        onPress={onPress}
        disabled={buttonDisabled}
        style={({ pressed }) => ({
          flexDirection: "row",
          alignItems: "center",
          gap: 6,
          paddingHorizontal: 12,
          paddingVertical: 12,
          minHeight: 44,
          borderRadius: 12,
          backgroundColor: buttonMuted ? colors.secondary : colors.foreground,
          opacity: pressed || buttonDisabled ? 0.7 : 1,
        })}
      >
        {generate.isPending ? (
          <ActivityIndicator
            size="small"
            color={buttonMuted ? colors.mutedForeground : colors.background}
          />
        ) : (
          <Feather
            name={dailyLimit === 0 ? "lock" : "zap"}
            size={13}
            color={buttonMuted ? colors.mutedForeground : colors.background}
          />
        )}
        <Text
          style={{
            fontFamily: "Inter_700Bold",
            fontSize: 12,
            color: buttonMuted ? colors.mutedForeground : colors.background,
          }}
        >
          {buttonLabel()}
        </Text>
      </Pressable>
    </View>
  );
}

function LessonCard({
  lesson,
  isAi,
  onPress,
}: {
  lesson: Lesson;
  isAi: boolean;
  onPress: () => void;
}) {
  const colors = useColors();
  const app = useApp();

  const assignedTo = app.children.filter((c) =>
    app.assignments.some(
      (a) =>
        a.type === "lesson" &&
        a.refId === lesson.id &&
        a.childId === c.id &&
        a.status !== "completed",
    ),
  );

  const completedBy = app.children.filter((c) =>
    app.assignments.some(
      (a) =>
        a.type === "lesson" &&
        a.refId === lesson.id &&
        a.childId === c.id &&
        a.status === "completed",
    ),
  );

  return (
    <Pressable onPress={onPress}>
      <Card>
        <View style={{ flexDirection: "row", gap: 14 }}>
          <View
            style={[
              styles.lessonIcon,
              { backgroundColor: isAi ? colors.primary : colors.lessonMuted },
            ]}
          >
            <Feather
              name={lesson.iconName as keyof typeof Feather.glyphMap}
              size={22}
              color={isAi ? colors.primaryForeground : colors.lesson}
            />
          </View>
          <View style={{ flex: 1 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
                marginBottom: 4,
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 11,
                  color: colors.mutedForeground,
                  letterSpacing: 0.6,
                  textTransform: "uppercase",
                }}
              >
                {lesson.category} · {lesson.durationMin} min
              </Text>
              {isAi ? (
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 3,
                    paddingHorizontal: 7,
                    paddingVertical: 2,
                    borderRadius: 999,
                    backgroundColor: colors.primary,
                  }}
                >
                  <Feather name="zap" size={9} color={colors.primaryForeground} />
                  <Text
                    style={{
                      fontFamily: "Inter_700Bold",
                      fontSize: 9,
                      color: colors.primaryForeground,
                      letterSpacing: 0.5,
                    }}
                  >
                    AI
                  </Text>
                </View>
              ) : null}
            </View>
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 17,
                color: colors.foreground,
                marginBottom: 4,
                letterSpacing: -0.3,
              }}
            >
              {lesson.title}
            </Text>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 14,
                color: colors.mutedForeground,
                lineHeight: 19,
              }}
            >
              {lesson.summary}
            </Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginTop: 12,
                gap: 10,
                flexWrap: "wrap",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 4,
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                  borderRadius: 999,
                  backgroundColor: colors.secondary,
                }}
              >
                <Feather name="award" size={12} color={colors.secondaryForeground} />
                <Text
                  style={{
                    fontFamily: "Inter_700Bold",
                    fontSize: 12,
                    color: colors.secondaryForeground,
                  }}
                >
                  {formatMoney(lesson.rewardCents)}
                </Text>
              </View>
              {assignedTo.length > 0 ? (
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <Feather name="clock" size={12} color={colors.mutedForeground} />
                  <Text
                    style={{
                      fontFamily: "Inter_500Medium",
                      fontSize: 12,
                      color: colors.mutedForeground,
                    }}
                  >
                    Assigned to {assignedTo.length}
                  </Text>
                </View>
              ) : null}
              {completedBy.length > 0 ? (
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <Feather name="check-circle" size={12} color={colors.primary} />
                  <Text
                    style={{
                      fontFamily: "Inter_500Medium",
                      fontSize: 12,
                      color: colors.primary,
                    }}
                  >
                    Done by {completedBy.length}
                  </Text>
                </View>
              ) : null}
            </View>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  chipText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
  },
  balanceStrip: {
    padding: 16,
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  stripName: {
    fontFamily: "Inter_700Bold",
    fontSize: 16,
    color: "#FFFFFF",
  },
  stripCaption: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: "rgba(255,255,255,0.85)",
  },
  stripBalance: {
    fontFamily: "Inter_700Bold",
    fontSize: 22,
    color: "#FFFFFF",
    letterSpacing: -0.5,
  },
  lessonIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
});
