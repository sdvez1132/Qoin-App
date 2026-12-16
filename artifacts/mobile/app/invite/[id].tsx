import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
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
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import { buildInviteUrl, copyInvite, shareInvite } from "@/lib/invite";

export default function InviteScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const app = useApp();
  const { id } = useLocalSearchParams<{ id: string }>();
  const child = id ? app.getChild(id) : undefined;

  const [status, setStatus] = useState<string | null>(null);

  const url = useMemo(() => {
    if (!child) return "";
    return buildInviteUrl({ name: child.name, color: child.color });
  }, [child]);

  if (!child) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          paddingTop: insets.top + 24,
          paddingHorizontal: 20,
        }}
      >
        <Text
          style={{
            fontFamily: "Inter_600SemiBold",
            color: colors.foreground,
          }}
        >
          Child not found.
        </Text>
        <Button label="Close" variant="ghost" onPress={() => router.back()} />
      </View>
    );
  }

  const handleShare = async () => {
    const result = await shareInvite({ name: child.name, color: child.color });
    if (result === "shared") setStatus("Invite shared!");
    else if (result === "copied") setStatus("Link copied to clipboard");
    else setStatus("Could not share — copy the link below");
  };

  const handleCopy = async () => {
    const ok = await copyInvite({ name: child.name, color: child.color });
    setStatus(ok ? "Link copied!" : "Could not copy");
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: insets.top + 12,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "flex-end",
          paddingHorizontal: 20,
        }}
      >
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.closeBtn,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <Feather name="x" size={18} color={colors.foreground} />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: 24 + insets.bottom,
          gap: 18,
        }}
      >
        <View style={{ alignItems: "center", paddingTop: 12 }}>
          <Avatar name={child.name} color={child.color} size={84} />
          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 24,
              color: colors.foreground,
              marginTop: 14,
              letterSpacing: -0.4,
            }}
          >
            Invite {child.name}
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 15,
              color: colors.mutedForeground,
              textAlign: "center",
              marginTop: 6,
              maxWidth: 320,
              lineHeight: 22,
            }}
          >
            Send this link to {child.name}&apos;s device. When they open it, they&apos;ll
            join the family in kid mode.
          </Text>
        </View>

        <Card>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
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
              <Feather name="link" size={16} color={colors.foreground} />
            </View>
            <Text
              numberOfLines={2}
              style={{
                flex: 1,
                fontFamily: "Inter_500Medium",
                fontSize: 13,
                color: colors.foreground,
              }}
            >
              {url}
            </Text>
          </View>
        </Card>

        <View style={{ gap: 10 }}>
          <Button
            label={Platform.OS === "web" ? "Share or copy link" : "Send invite"}
            onPress={handleShare}
            iconLeft={
              <Feather
                name="share-2"
                size={16}
                color={colors.primaryForeground}
              />
            }
          />
          <Button
            label="Copy link"
            variant="ghost"
            onPress={handleCopy}
            iconLeft={
              <Feather name="copy" size={16} color={colors.foreground} />
            }
          />
        </View>

        {status ? (
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 13,
              color: colors.primary,
              textAlign: "center",
            }}
          >
            {status}
          </Text>
        ) : null}

        <Card>
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 14,
              color: colors.foreground,
              marginBottom: 6,
            }}
          >
            How it works
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 13,
              color: colors.mutedForeground,
              lineHeight: 19,
            }}
          >
            • Open the link on your child&apos;s phone or tablet.{"\n"}
            • Their device will load Qoin Wealth and offer to join as {child.name}.{"\n"}
            • Each device tracks its own progress — you&apos;ll review task photos
            on yours.
          </Text>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
