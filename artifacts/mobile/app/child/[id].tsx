import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Avatar } from "@/components/Avatar";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { EmptyState } from "@/components/EmptyState";
import { HeaderBar } from "@/components/HeaderBar";
import { getPrefilledChore } from "@/constants/data";
import {
  AllowanceCadence,
  Assignment,
  formatMoney,
  useApp,
} from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import { getReadableTextColor } from "@/lib/color-contrast";

export default function ChildDetail() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const app = useApp();
  const { id } = useLocalSearchParams<{ id: string }>();
  const child = id ? app.getChild(id) : undefined;

  const [showCashModal, setShowCashModal] = useState(false);
  const [showAllowanceModal, setShowAllowanceModal] = useState(false);

  if (!child) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          paddingTop: insets.top + 24,
        }}
      >
        <HeaderBar showBack title="Not found" />
      </View>
    );
  }

  const assignments = app.getAssignmentsForChild(child.id);
  const active = assignments.filter((a) => a.status !== "completed");
  const completed = assignments
    .filter((a) => a.status === "completed")
    .sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0));

  const totalEarned = completed
    .filter((a) => !a.isCashPayment)
    .reduce((s, a) => s + a.rewardCents, 0);
  const childTextColor = getReadableTextColor(child.color);

  const confirmRemove = () => {
    Alert.alert(
      `Remove ${child.name}?`,
      "All their assignments and history will be removed.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => {
            app.removeChild(child.id);
            router.back();
          },
        },
      ],
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <HeaderBar showBack subtitle="Child profile" title={child.name} />

      <CashPaymentModal
        visible={showCashModal}
        childName={child.name}
        balanceCents={child.balanceCents}
        onConfirm={(cents) => {
          app.markPaidInCash(child.id, cents);
          setShowCashModal(false);
        }}
        onCancel={() => setShowCashModal(false)}
      />

      <AllowanceModal
        visible={showAllowanceModal}
        child={child}
        onSave={(cents, cadence) => {
          app.setAllowance(child.id, cents, cadence);
          setShowAllowanceModal(false);
        }}
        onClear={() => {
          app.clearAllowance(child.id);
          setShowAllowanceModal(false);
        }}
        onCancel={() => setShowAllowanceModal(false)}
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
              styles.profile,
              { backgroundColor: child.color },
            ]}
          >
            <Avatar
              name={child.name}
              color="rgba(255,255,255,0.2)"
              textColor={childTextColor}
              size={64}
            />
            <View style={{ flex: 1 }}>
              <Text style={[styles.profileName, { color: childTextColor }]}>
                {child.name}
              </Text>
              <Text style={[styles.profileBalance, { color: childTextColor }]}>
                {formatMoney(child.balanceCents)} balance
              </Text>
              <Text style={[styles.profileEarned, { color: childTextColor }]}>
                {formatMoney(totalEarned)} earned · {completed.length} completed
              </Text>
            </View>
          </View>
        </Card>

        <WishlistGoalSection childId={child.id} />

        <View style={{ flexDirection: "row", gap: 10, flexWrap: "wrap" }}>
          <Button
            label="Open as kid"
            onPress={() => app.switchToKid(child.id)}
            style={{ flex: 1, minWidth: 140 }}
            iconLeft={
              <Feather name="play" size={16} color={colors.primaryForeground} />
            }
          />
          <Button
            label="Send link"
            variant="secondary"
            onPress={() => router.push(`/invite/${child.id}`)}
            style={{ flex: 1, minWidth: 140 }}
            iconLeft={
              <Feather
                name="share-2"
                size={16}
                color={colors.secondaryForeground}
              />
            }
          />
        </View>

        <View style={{ flexDirection: "row", gap: 10, flexWrap: "wrap" }}>
          <Pressable
            onPress={() => setShowCashModal(true)}
            style={({ pressed }) => [
              styles.utilBtn,
              {
                flex: 1,
                backgroundColor: pressed ? colors.muted : colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <Feather name="dollar-sign" size={16} color={colors.savings} />
            <Text style={[styles.utilBtnText, { color: colors.foreground }]}>
              Pay in cash
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setShowAllowanceModal(true)}
            style={({ pressed }) => [
              styles.utilBtn,
              {
                flex: 1,
                backgroundColor: pressed ? colors.muted : colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <Feather name="calendar" size={16} color={colors.chore} />
            <Text style={[styles.utilBtnText, { color: colors.foreground }]}>
              {child.allowanceCents
                ? `${formatMoney(child.allowanceCents)} ${child.allowanceCadence}`
                : "Set allowance"}
            </Text>
          </Pressable>
        </View>

        <View style={{ gap: 8 }}>
          <SectionTitle title={`Active (${active.length})`} />
          {active.length === 0 ? (
            <Card>
              <EmptyState
                icon="inbox"
                title="Nothing assigned"
                description="Assign a lesson or task to keep them busy."
              />
            </Card>
          ) : (
            active.map((a) => <AssignmentRow key={a.id} a={a} />)
          )}
        </View>

        <View style={{ gap: 8 }}>
          <SectionTitle title={`Completed (${completed.length})`} />
          {completed.length === 0 ? (
            <Card>
              <EmptyState
                icon="award"
                title="No history yet"
                description="Completed lessons and tasks will show up here."
              />
            </Card>
          ) : (
            completed.slice(0, 20).map((a) => <AssignmentRow key={a.id} a={a} />)
          )}
        </View>

        <Pressable
          onPress={confirmRemove}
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
              fontSize: 13,
              color: colors.destructive,
            }}
          >
            Remove {child.name}
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

function CashPaymentModal({
  visible,
  childName,
  balanceCents,
  onConfirm,
  onCancel,
}: {
  visible: boolean;
  childName: string;
  balanceCents: number;
  onConfirm: (cents: number) => void;
  onCancel: () => void;
}) {
  const colors = useColors();
  const [amountText, setAmountText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = () => {
    setError(null);
    const num = parseFloat(amountText);
    if (isNaN(num) || num <= 0) {
      setError("Enter a valid amount.");
      return;
    }
    const cents = Math.round(num * 100);
    if (cents > balanceCents) {
      setError(`${childName} only has ${formatMoney(balanceCents)}.`);
      return;
    }
    onConfirm(cents);
    setAmountText("");
    setError(null);
  };

  const handleCancel = () => {
    setAmountText("");
    setError(null);
    onCancel();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <KeyboardAvoidingView
        style={styles.modalOverlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={[styles.modalBox, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <Text style={[styles.modalTitle, { color: colors.foreground }]}>
            Pay {childName} in cash
          </Text>
          <Text style={[styles.modalBody, { color: colors.mutedForeground }]}>
            Confirm you've paid this amount in real cash. It will be deducted from their in-app balance.
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Text style={{ fontFamily: "Inter_700Bold", fontSize: 22, color: colors.foreground }}>$</Text>
            <TextInput
              value={amountText}
              onChangeText={setAmountText}
              placeholder="0.00"
              placeholderTextColor={colors.mutedForeground}
              keyboardType="decimal-pad"
              style={{
                flex: 1,
                fontFamily: "Inter_700Bold",
                fontSize: 28,
                color: colors.foreground,
                borderWidth: 1,
                borderColor: colors.border,
                borderRadius: 12,
                paddingHorizontal: 14,
                paddingVertical: 10,
                backgroundColor: colors.background,
              }}
              autoFocus
            />
          </View>
          {error ? (
            <Text style={{ fontFamily: "Inter_500Medium", fontSize: 13, color: colors.destructive }}>
              {error}
            </Text>
          ) : null}
          <Text style={{ fontFamily: "Inter_400Regular", fontSize: 12, color: colors.mutedForeground }}>
            Balance: {formatMoney(balanceCents)}
          </Text>
          <View style={{ gap: 10, marginTop: 4 }}>
            <Button label="Mark as paid" onPress={handleConfirm} />
            <Button label="Cancel" variant="ghost" onPress={handleCancel} />
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function AllowanceModal({
  visible,
  child,
  onSave,
  onClear,
  onCancel,
}: {
  visible: boolean;
  child: ReturnType<typeof useApp>["children"][0];
  onSave: (cents: number, cadence: AllowanceCadence) => void;
  onClear: () => void;
  onCancel: () => void;
}) {
  const colors = useColors();
  const [amountText, setAmountText] = useState(
    child.allowanceCents ? (child.allowanceCents / 100).toFixed(2) : "",
  );
  const [cadence, setCadence] = useState<AllowanceCadence>(
    child.allowanceCadence ?? "weekly",
  );
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    if (visible) {
      setAmountText(child.allowanceCents ? (child.allowanceCents / 100).toFixed(2) : "");
      setCadence(child.allowanceCadence ?? "weekly");
      setError(null);
    }
  }, [visible, child.allowanceCents, child.allowanceCadence]);

  const handleSave = () => {
    setError(null);
    const num = parseFloat(amountText);
    if (isNaN(num) || num <= 0) {
      setError("Enter a valid allowance amount.");
      return;
    }
    onSave(Math.round(num * 100), cadence);
    setError(null);
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <KeyboardAvoidingView
        style={styles.modalOverlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={[styles.modalBox, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
          <Text style={[styles.modalTitle, { color: colors.foreground }]}>
            Allowance for {child.name}
          </Text>
          <Text style={[styles.modalBody, { color: colors.mutedForeground }]}>
            Set an automatic recurring allowance. It deposits when the app is opened after the period has elapsed.
          </Text>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Text style={{ fontFamily: "Inter_700Bold", fontSize: 22, color: colors.foreground }}>$</Text>
            <TextInput
              value={amountText}
              onChangeText={setAmountText}
              placeholder="0.00"
              placeholderTextColor={colors.mutedForeground}
              keyboardType="decimal-pad"
              style={{
                flex: 1,
                fontFamily: "Inter_700Bold",
                fontSize: 28,
                color: colors.foreground,
                borderWidth: 1,
                borderColor: colors.border,
                borderRadius: 12,
                paddingHorizontal: 14,
                paddingVertical: 10,
                backgroundColor: colors.background,
              }}
              autoFocus
            />
          </View>

          <View style={{ flexDirection: "row", gap: 10 }}>
            {(["weekly", "monthly"] as AllowanceCadence[]).map((c) => (
              <Pressable
                key={c}
                onPress={() => setCadence(c)}
                style={{
                  flex: 1,
                  paddingVertical: 10,
                  minHeight: 44,
                  borderRadius: 12,
                  borderWidth: 1.5,
                  borderColor: cadence === c ? colors.primary : colors.border,
                  backgroundColor: cadence === c ? colors.primary + "18" : colors.background,
                  alignItems: "center",
                  justifyContent: "center",
                }}
                accessibilityRole="button"
              >
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 14,
                    color: cadence === c ? colors.primary : colors.foreground,
                    textTransform: "capitalize",
                  }}
                >
                  {c}
                </Text>
              </Pressable>
            ))}
          </View>

          {error ? (
            <Text style={{ fontFamily: "Inter_500Medium", fontSize: 13, color: colors.destructive }}>
              {error}
            </Text>
          ) : null}

          <View style={{ gap: 10, marginTop: 4 }}>
            <Button label="Save allowance" onPress={handleSave} />
            {child.allowanceCents ? (
              <Button label="Remove allowance" variant="ghost" onPress={onClear} />
            ) : null}
            <Button label="Cancel" variant="ghost" onPress={onCancel} />
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function WishlistGoalSection({ childId }: { childId: string }) {
  const colors = useColors();
  const app = useApp();
  const child = app.getChild(childId);
  const goal = app.getWishlistGoal(childId);

  if (!child || !goal) return null;

  const progress = Math.min(1, child.balanceCents / goal.priceCents);
  const isReady = goal.status === "ready";

  function confirmPurchase() {
    Alert.alert(
      `Purchase "${goal!.title}"?`,
      `This will deduct ${formatMoney(goal!.priceCents)} from ${child!.name}'s balance of ${formatMoney(child!.balanceCents)}.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Purchase",
          onPress: () => app.purchaseWishlistGoal(child!.id),
        },
      ],
    );
  }

  return (
    <Card
      style={
        isReady
          ? { borderColor: colors.savings, borderWidth: 2 }
          : undefined
      }
    >
      <View style={{ gap: 12 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: isReady ? colors.savings : colors.savingsMuted,
            }}
          >
            <Feather
              name={isReady ? "check-circle" : "star"}
              size={22}
              color={isReady ? colors.savingsForeground : colors.savings}
            />
          </View>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 15,
                  color: colors.foreground,
                  flex: 1,
                }}
                numberOfLines={1}
              >
                {goal.title}
              </Text>
              {isReady ? (
                <View
                  style={{
                    backgroundColor: colors.savings,
                    borderRadius: 999,
                    paddingHorizontal: 10,
                    paddingVertical: 3,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Inter_700Bold",
                      fontSize: 11,
                      color: colors.savingsForeground,
                    }}
                  >
                    Ready to buy!
                  </Text>
                </View>
              ) : null}
            </View>
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 13,
                color: colors.mutedForeground,
                marginTop: 2,
              }}
            >
              Goal: {formatMoney(goal.priceCents)} · Saved: {formatMoney(child.balanceCents)}
            </Text>
          </View>
        </View>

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

        {isReady ? (
          <Button
            label={`Purchase "${goal.title}"`}
            onPress={confirmPurchase}
            iconLeft={
              <Feather name="shopping-bag" size={16} color={colors.primaryForeground} />
            }
          />
        ) : (
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 12,
              color: colors.mutedForeground,
              textAlign: "center",
            }}
          >
            {Math.round(progress * 100)}% of the way there — keep earning!
          </Text>
        )}
      </View>
    </Card>
  );
}

function AssignmentRow({ a }: { a: Assignment }) {
  const colors = useColors();
  const router = useRouter();
  const app = useApp();

  if (a.isCashPayment) {
    return (
      <Card>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: colors.savingsMuted,
            }}
          >
            <Feather name="dollar-sign" size={18} color={colors.savings} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: "Inter_600SemiBold", fontSize: 15, color: colors.foreground }}>
              Paid in cash
            </Text>
            <Text style={{ fontFamily: "Inter_500Medium", fontSize: 12, color: colors.mutedForeground }}>
              Parent confirmed cash payment
            </Text>
          </View>
          <Text style={{ fontFamily: "Inter_700Bold", fontSize: 14, color: colors.destructive }}>
            −{formatMoney(Math.abs(a.rewardCents))}
          </Text>
        </View>
      </Card>
    );
  }

  const label =
    a.type === "lesson"
      ? (app.findLesson(a.refId)?.title ?? "Deleted lesson")
      : a.refSource === "library"
        ? (getPrefilledChore(a.refId)?.title ?? "Deleted task")
        : (app.customChores.find((c) => c.id === a.refId)?.title ?? "Deleted task");

  const iconName =
    a.type === "lesson"
      ? (app.findLesson(a.refId)?.iconName ?? "book")
      : a.refSource === "library"
        ? (getPrefilledChore(a.refId)?.iconName ?? "check")
        : (app.customChores.find((c) => c.id === a.refId)?.iconName ?? "check");

  return (
    <Pressable
      onPress={() => {
        if (a.type === "lesson") router.push(`/lesson/${a.refId}`);
        else router.push(`/chore/${a.id}`);
      }}
    >
      <Card>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: colors.muted,
            }}
          >
            <Feather
              name={iconName as keyof typeof Feather.glyphMap}
              size={18}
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
              {label}
            </Text>
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 12,
                color: colors.mutedForeground,
              }}
            >
              {a.type === "lesson" ? "Lesson" : "Task"} ·{" "}
              {a.status === "completed"
                ? "Completed"
                : a.status === "submitted"
                  ? "Awaiting review"
                  : "Assigned"}
            </Text>
          </View>
          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 14,
              color:
                a.status === "completed" ? colors.primary : colors.foreground,
            }}
          >
            {a.status === "completed" ? "+" : ""}
            {formatMoney(a.rewardCents)}
          </Text>
        </View>
      </Card>
    </Pressable>
  );
}

function SectionTitle({ title }: { title: string }) {
  const colors = useColors();
  return (
    <Text
      style={{
        fontFamily: "Inter_700Bold",
        fontSize: 16,
        color: colors.foreground,
        paddingHorizontal: 4,
      }}
    >
      {title}
    </Text>
  );
}

const styles = StyleSheet.create({
  profile: {
    padding: 20,
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  profileName: {
    fontFamily: "Inter_700Bold",
    fontSize: 22,
    color: "#FFFFFF",
  },
  profileBalance: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
    color: "rgba(255,255,255,0.95)",
    marginTop: 2,
  },
  profileEarned: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: "rgba(255,255,255,0.85)",
    marginTop: 2,
  },
  utilBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    minHeight: 44,
    borderRadius: 14,
    borderWidth: 1,
  },
  utilBtnText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  modalBox: {
    width: "100%",
    padding: 24,
    gap: 14,
  },
  modalTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 20,
  },
  modalBody: {
    fontFamily: "Inter_500Medium",
    fontSize: 14,
    lineHeight: 20,
  },
});
