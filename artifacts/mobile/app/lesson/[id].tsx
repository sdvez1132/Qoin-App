import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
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
import { HeaderBar } from "@/components/HeaderBar";
import { RewardEditor } from "@/components/RewardEditor";
import { formatMoney, useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

type Mode = "read" | "quiz" | "result";

export default function LessonDetail() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const app = useApp();
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = id ? app.findLesson(id) : undefined;

  const [mode, setMode] = useState<Mode>("read");
  const [answers, setAnswers] = useState<number[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [assignReward, setAssignReward] = useState<number>(
    lesson?.rewardCents ?? 100,
  );

  React.useEffect(() => {
    if (lesson) setAssignReward(lesson.rewardCents);
  }, [lesson]);

  if (!lesson) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          paddingTop: insets.top + 24,
          paddingHorizontal: 20,
        }}
      >
        <Text style={{ fontFamily: "Inter_600SemiBold", color: colors.foreground }}>
          Lesson not found.
        </Text>
        <Button label="Back" variant="ghost" onPress={() => router.back()} />
      </View>
    );
  }

  const isParent = app.mode === "parent";
  const child = app.currentChildId ? app.getChild(app.currentChildId) : null;
  const activeAssignment = child
    ? app.getActiveLessonForChild(child.id, lesson.id)
    : undefined;

  if (lesson.quiz.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <HeaderBar showBack subtitle={`${lesson.category} · ${lesson.durationMin} min`} title={lesson.title} />
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 32, gap: 12 }}>
          <Text style={{ fontFamily: "Inter_600SemiBold", fontSize: 16, color: colors.foreground, textAlign: "center" }}>
            Quiz unavailable
          </Text>
          <Text style={{ fontFamily: "Inter_400Regular", fontSize: 14, color: colors.mutedForeground, textAlign: "center" }}>
            This lesson doesn't have any quiz questions yet.
          </Text>
          <Button label="Back" variant="ghost" onPress={() => router.back()} />
        </View>
      </View>
    );
  }

  const handleAnswer = (idx: number) => {
    if (Platform.OS !== "web") {
      Haptics.selectionAsync().catch(() => {});
    }
    const nextAnswers = [...answers, idx];
    setAnswers(nextAnswers);
    if (questionIndex + 1 >= lesson.quiz.length) {
      setMode("result");
      const score = nextAnswers.reduce(
        (acc, a, i) => acc + (a === lesson.quiz[i]!.correctIndex ? 1 : 0),
        0,
      );
      if (score === lesson.quiz.length && activeAssignment) {
        app.completeLesson(activeAssignment.id, score);
        if (Platform.OS !== "web") {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(
            () => {},
          );
        }
      } else if (Platform.OS !== "web") {
        Haptics.notificationAsync(
          score === lesson.quiz.length
            ? Haptics.NotificationFeedbackType.Success
            : Haptics.NotificationFeedbackType.Warning,
        ).catch(() => {});
      }
    } else {
      setQuestionIndex(questionIndex + 1);
    }
  };

  const restart = () => {
    setAnswers([]);
    setQuestionIndex(0);
    setMode("quiz");
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <HeaderBar
        showBack
        subtitle={`${lesson.category} · ${lesson.durationMin} min`}
        title={lesson.title}
      />

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: 40 + insets.bottom,
          gap: 16,
        }}
      >
        <Card padded={false}>
          <View
            style={[
              styles.banner,
              { backgroundColor: colors.foreground },
            ]}
          >
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: colors.accent,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Feather
                name={lesson.iconName as keyof typeof Feather.glyphMap}
                size={26}
                color="#3B2A00"
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.bannerTitle}>{lesson.summary}</Text>
              <View style={styles.bannerRow}>
                <Feather name="award" size={14} color={colors.accent} />
                <Text style={styles.bannerCaption}>
                  Earn {formatMoney(lesson.rewardCents)} by passing the quiz
                </Text>
              </View>
            </View>
          </View>
        </Card>

        {mode === "read" ? (
          <>
            <Card>
              <View style={{ gap: 12 }}>
                {lesson.body.map((p, i) => (
                  <Text
                    key={i}
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 16,
                      lineHeight: 24,
                      color: colors.foreground,
                    }}
                  >
                    {p}
                  </Text>
                ))}
              </View>
            </Card>

            {!isParent && child ? (
              activeAssignment ? (
                <Button
                  label={`Take the quiz (${lesson.quiz.length} questions)`}
                  onPress={() => setMode("quiz")}
                  iconLeft={
                    <Feather
                      name="play"
                      size={16}
                      color={colors.primaryForeground}
                    />
                  }
                />
              ) : (
                <Card>
                  <Text
                    style={{
                      fontFamily: "Inter_500Medium",
                      fontSize: 14,
                      color: colors.mutedForeground,
                      textAlign: "center",
                    }}
                  >
                    A grown-up needs to assign this lesson to you first.
                  </Text>
                </Card>
              )
            ) : (
              <View style={{ gap: 10 }}>
                <Button
                  label={pickerOpen ? "Hide assign options" : "Assign to a child"}
                  onPress={() => {
                    if (app.children.length === 0) {
                      router.push("/child/new");
                      return;
                    }
                    setPickerOpen((p) => !p);
                  }}
                  iconLeft={
                    <Feather name="send" size={16} color={colors.primaryForeground} />
                  }
                />
                {pickerOpen ? (
                  <Card>
                    <View style={{ gap: 14 }}>
                      <RewardEditor
                        value={assignReward}
                        onChange={setAssignReward}
                        label="Custom reward"
                      />
                      <View
                        style={{
                          height: 1,
                          backgroundColor: colors.border,
                        }}
                      />
                      <Text
                        style={{
                          fontFamily: "Inter_600SemiBold",
                          fontSize: 14,
                          color: colors.foreground,
                        }}
                      >
                        Assign to
                      </Text>
                      {app.children.map((c) => {
                        const active = app.getActiveLessonForChild(c.id, lesson.id);
                        return (
                          <Pressable
                            key={c.id}
                            disabled={!!active}
                            onPress={() => {
                              app.assignLesson(lesson.id, c.id, assignReward);
                              setPickerOpen(false);
                            }}
                            style={({ pressed }) => [
                              {
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 10,
                                paddingVertical: 10,
                                paddingHorizontal: 12,
                                borderRadius: 12,
                                borderWidth: 1,
                                borderColor: colors.border,
                                opacity: active ? 0.5 : pressed ? 0.85 : 1,
                              },
                            ]}
                          >
                            <Avatar name={c.name} color={c.color} size={28} />
                            <Text
                              style={{
                                fontFamily: "Inter_600SemiBold",
                                color: colors.foreground,
                                flex: 1,
                              }}
                            >
                              {c.name}
                            </Text>
                            {active ? (
                              <Text
                                style={{
                                  fontFamily: "Inter_500Medium",
                                  fontSize: 12,
                                  color: colors.mutedForeground,
                                }}
                              >
                                Already assigned
                              </Text>
                            ) : (
                              <Feather
                                name="plus"
                                size={16}
                                color={colors.primary}
                              />
                            )}
                          </Pressable>
                        );
                      })}
                    </View>
                  </Card>
                ) : null}
              </View>
            )}
          </>
        ) : null}

        {mode === "quiz" ? (
          <Card>
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 12,
                color: colors.mutedForeground,
                letterSpacing: 0.5,
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              Question {questionIndex + 1} of {lesson.quiz.length}
            </Text>
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 20,
                color: colors.foreground,
                marginBottom: 18,
                lineHeight: 28,
              }}
            >
              {lesson.quiz[questionIndex]!.question}
            </Text>
            <View style={{ gap: 10 }}>
              {lesson.quiz[questionIndex]!.options.map((opt, i) => (
                <Pressable
                  key={i}
                  onPress={() => handleAnswer(i)}
                  style={({ pressed }) => [
                    {
                      paddingVertical: 14,
                      paddingHorizontal: 16,
                      borderRadius: 14,
                      borderWidth: 1,
                      borderColor: colors.border,
                      backgroundColor: pressed ? colors.muted : colors.background,
                    },
                  ]}
                >
                  <Text
                    style={{
                      fontFamily: "Inter_500Medium",
                      fontSize: 15,
                      color: colors.foreground,
                    }}
                  >
                    {opt}
                  </Text>
                </Pressable>
              ))}
            </View>
          </Card>
        ) : null}

        {mode === "result" ? (
          <ResultView
            answers={answers}
            lessonId={lesson.id}
            onRestart={restart}
            onDone={() => router.back()}
          />
        ) : null}
      </ScrollView>
    </View>
  );
}

const STAR_COUNT = 5;

function StarBurst({ visible }: { visible: boolean }) {
  const anims = useRef(
    Array.from({ length: STAR_COUNT }, () => new Animated.Value(0)),
  ).current;

  useEffect(() => {
    if (!visible) return;
    Animated.stagger(
      80,
      anims.map((a) =>
        Animated.spring(a, {
          toValue: 1,
          friction: 5,
          tension: 180,
          useNativeDriver: true,
        }),
      ),
    ).start();
  }, [visible, anims]);

  if (!visible) return null;

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "center",
        gap: 10,
        marginBottom: 16,
      }}
    >
      {anims.map((anim, i) => (
        <Animated.View
          key={i}
          style={{
            transform: [{ scale: anim }],
            opacity: anim,
          }}
        >
          <Feather name="star" size={32} color="#FFBB00" />
        </Animated.View>
      ))}
    </View>
  );
}

function ResultView({
  answers,
  lessonId,
  onRestart,
  onDone,
}: {
  answers: number[];
  lessonId: string;
  onRestart: () => void;
  onDone: () => void;
}) {
  const colors = useColors();
  const app = useApp();
  const lesson = app.findLesson(lessonId);

  if (!lesson) {
    return (
      <View style={{ gap: 14 }}>
        <Button label="Done" onPress={onDone} />
      </View>
    );
  }

  const score = answers.reduce(
    (acc, a, i) => acc + (a === lesson.quiz[i]!.correctIndex ? 1 : 0),
    0,
  );
  const passed = score === lesson.quiz.length;

  useEffect(() => {
    if (passed && Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(
        () => {},
      );
    }
  }, [passed]);

  return (
    <View style={{ gap: 14 }}>
      <Card>
        <View style={{ alignItems: "center", paddingVertical: 12 }}>
          <StarBurst visible={passed} />
          <View
            style={{
              width: 88,
              height: 88,
              borderRadius: 44,
              backgroundColor: passed ? colors.achievement : colors.muted,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 14,
            }}
          >
            <Feather
              name={passed ? "award" : "rotate-ccw"}
              size={40}
              color={passed ? colors.achievementForeground : colors.mutedForeground}
            />
          </View>
          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 26,
              color: colors.foreground,
              marginBottom: 6,
              letterSpacing: -0.5,
            }}
          >
            {passed ? "You earned it!" : "Almost there!"}
          </Text>
          {passed ? (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                backgroundColor: colors.lessonMuted,
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 999,
                marginTop: 4,
              }}
            >
              <Feather name="dollar-sign" size={14} color={colors.lesson} />
              <Text
                style={{
                  fontFamily: "Inter_700Bold",
                  fontSize: 15,
                  color: colors.lesson,
                }}
              >
                +{formatMoney(lesson.rewardCents)} added to your balance
              </Text>
            </View>
          ) : (
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 14,
                color: colors.mutedForeground,
                textAlign: "center",
                marginTop: 4,
              }}
            >
              {score} of {lesson.quiz.length} correct — get them all to earn coins
            </Text>
          )}
        </View>
      </Card>

      <Card>
        <View style={{ gap: 12 }}>
          {lesson.quiz.map((q, i) => {
            const correct = answers[i] === q.correctIndex;
            return (
              <View key={i} style={{ flexDirection: "row", gap: 10 }}>
                <View
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 12,
                    backgroundColor: correct ? colors.lessonMuted : "#FEE2E2",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: 1,
                  }}
                >
                  <Feather
                    name={correct ? "check" : "x"}
                    size={14}
                    color={correct ? colors.lesson : colors.destructive}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontFamily: "Inter_600SemiBold",
                      fontSize: 14,
                      color: colors.foreground,
                    }}
                  >
                    {q.question}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "Inter_500Medium",
                      fontSize: 13,
                      color: colors.mutedForeground,
                    }}
                  >
                    {q.options[q.correctIndex]}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </Card>

      {passed ? (
        <Button label="Done" onPress={onDone} />
      ) : (
        <View style={{ gap: 10 }}>
          <Button label="Try again" onPress={onRestart} />
          <Button label="Back" variant="ghost" onPress={onDone} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 18,
    borderRadius: 22,
  },
  bannerTitle: {
    fontFamily: "Inter_500Medium",
    fontSize: 14,
    color: "#FFFFFF",
    lineHeight: 20,
    marginBottom: 4,
  },
  bannerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  bannerCaption: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: "#FBBF24",
  },
});
