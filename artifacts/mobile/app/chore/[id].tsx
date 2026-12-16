import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Linking,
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
import { getPrefilledChore } from "@/constants/data";
import { formatMoney, useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import { getReadableTextColor } from "@/lib/color-contrast";

export default function ChoreDetail() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const app = useApp();
  const { id } = useLocalSearchParams<{ id: string }>();

  const assignment = app.assignments.find((a) => a.id === id);
  const [busy, setBusy] = useState(false);

  if (!assignment) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          paddingTop: insets.top + 24,
          paddingHorizontal: 20,
        }}
      >
        <HeaderBar showBack title="Not found" />
      </View>
    );
  }

  const child = app.getChild(assignment.childId);
  const chore =
    assignment.refSource === "library"
      ? getPrefilledChore(assignment.refId)
      : app.customChores.find((c) => c.id === assignment.refId);

  if (!child || !chore) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          paddingTop: insets.top + 24,
          paddingHorizontal: 20,
        }}
      >
        <HeaderBar showBack title="Task not found" />
      </View>
    );
  }

  const childTextColor = getReadableTextColor(child.color);
  const isParent = app.mode === "parent";
  const isMine = !isParent && app.currentChildId === child.id;

  const pickImage = async (source: "camera" | "library") => {
    setBusy(true);
    try {
      const perm =
        source === "camera"
          ? await ImagePicker.requestCameraPermissionsAsync()
          : await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        Alert.alert(
          "Permission needed",
          source === "camera"
            ? "Allow camera access in Settings so you can take a photo."
            : "Allow photo library access in Settings so you can upload a photo.",
          [
            { text: "Not now", style: "cancel" },
            {
              text: "Open Settings",
              onPress: () => {
                if (Platform.OS !== "web") Linking.openSettings();
              },
            },
          ],
        );
        return;
      }
      const result =
        source === "camera"
          ? await ImagePicker.launchCameraAsync({
              mediaTypes: ["images"],
              allowsEditing: false,
              quality: 0.7,
            })
          : await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ["images"],
              allowsEditing: false,
              quality: 0.7,
            });
      if (result.canceled) return;
      const asset = result.assets?.[0];
      if (!asset) return;
      app.submitChorePhoto(assignment.id, asset.uri);
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(
          () => {},
        );
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <HeaderBar
        showBack
        subtitle={isParent ? `${child.name}'s task` : "Your task"}
        title={chore.title}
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
              { backgroundColor: child.color },
            ]}
          >
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={styles.bannerSub}>Reward</Text>
              <Text style={styles.bannerAmount}>
                {formatMoney(assignment.rewardCents)}
              </Text>
            </View>
            <View style={{ alignItems: "center", gap: 6 }}>
              <Avatar
                name={child.name}
                color="rgba(255,255,255,0.2)"
                textColor={childTextColor}
                size={42}
              />
              <Text style={[styles.bannerName, { color: childTextColor }]}>
                {child.name}
              </Text>
            </View>
          </View>
        </Card>

        <Card>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              marginBottom: 6,
            }}
          >
            <Feather name="info" size={14} color={colors.mutedForeground} />
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 12,
                color: colors.mutedForeground,
                letterSpacing: 0.4,
                textTransform: "uppercase",
              }}
            >
              Status
            </Text>
          </View>
          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 18,
              color: colors.foreground,
            }}
          >
            {assignment.status === "assigned"
              ? "Waiting to be done"
              : assignment.status === "submitted"
                ? "Photo submitted"
                : "Completed"}
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 14,
              color: colors.mutedForeground,
              marginTop: 4,
              lineHeight: 20,
            }}
          >
            {assignment.status === "assigned"
              ? "Snap a photo when you finish so a grown-up can approve it."
              : assignment.status === "submitted"
                ? "A grown-up will review the photo and approve the reward."
                : `${formatMoney(assignment.rewardCents)} added to ${child.name}'s balance.`}
          </Text>
        </Card>

        {assignment.photoUri ? (
          <Card padded={false}>
            <Image
              source={{ uri: assignment.photoUri }}
              style={{
                width: "100%",
                aspectRatio: 4 / 3,
                borderRadius: 22,
              }}
              contentFit="cover"
            />
          </Card>
        ) : null}

        {isMine && assignment.status === "assigned" ? (
          <View style={{ gap: 10 }}>
            <Button
              label="Take a photo"
              loading={busy}
              onPress={() => pickImage("camera")}
              iconLeft={
                <Feather
                  name="camera"
                  size={16}
                  color={colors.primaryForeground}
                />
              }
            />
            <Button
              label="Choose from library"
              variant="ghost"
              onPress={() => pickImage("library")}
              iconLeft={
                <Feather name="image" size={16} color={colors.foreground} />
              }
            />
          </View>
        ) : null}

        {isMine && assignment.status === "submitted" ? (
          <Button
            label="Replace photo"
            variant="ghost"
            onPress={() => pickImage("camera")}
          />
        ) : null}

        {isParent && assignment.status === "submitted" ? (
          <View style={{ gap: 10 }}>
            <Button
              label={`Approve & pay ${formatMoney(assignment.rewardCents)}`}
              onPress={() => {
                app.approveChore(assignment.id);
                if (Platform.OS !== "web") {
                  Haptics.notificationAsync(
                    Haptics.NotificationFeedbackType.Success,
                  ).catch(() => {});
                }
                router.back();
              }}
              iconLeft={
                <Feather name="check" size={16} color={colors.primaryForeground} />
              }
            />
            <Button
              label="Send back"
              variant="ghost"
              onPress={() => app.rejectChore(assignment.id)}
            />
          </View>
        ) : null}

        {isParent && assignment.status !== "completed" ? (
          <Card>
            <RewardEditor
              value={assignment.rewardCents}
              onChange={(cents) =>
                app.updateAssignmentReward(assignment.id, cents)
              }
              label="Adjust reward"
            />
          </Card>
        ) : null}

        {isParent && assignment.status === "assigned" ? (
          <Button
            label="Cancel task"
            variant="ghost"
            onPress={() => {
              app.removeAssignment(assignment.id);
              router.back();
            }}
          />
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    padding: 22,
    borderRadius: 22,
    alignItems: "center",
  },
  bannerSub: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: "rgba(255,255,255,0.85)",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  bannerAmount: {
    fontFamily: "Inter_700Bold",
    fontSize: 38,
    color: "#FFFFFF",
    letterSpacing: -1.2,
  },
  bannerName: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 12,
    color: "#FFFFFF",
  },
});
