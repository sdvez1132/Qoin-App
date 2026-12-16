import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Avatar } from "@/components/Avatar";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";
import { parseInviteParam } from "@/lib/invite";

export default function JoinScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const app = useApp();
  const params = useLocalSearchParams<{ invite?: string }>();

  const payload = useMemo(() => {
    return parseInviteParam(params.invite);
  }, [params.invite]);

  if (!payload) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          paddingTop: insets.top + 40,
          paddingHorizontal: 20,
        }}
      >
        <Card>
          <View style={{ alignItems: "center", paddingVertical: 16 }}>
            <Feather name="alert-circle" size={32} color={colors.destructive} />
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 18,
                color: colors.foreground,
                marginTop: 12,
              }}
            >
              Invite link looks broken
            </Text>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 14,
                color: colors.mutedForeground,
                marginTop: 6,
                textAlign: "center",
              }}
            >
              Ask a grown-up to send it again.
            </Text>
          </View>
        </Card>
        <View style={{ marginTop: 16 }}>
          <Button label="Open Qoin Wealth" onPress={() => router.replace("/")} />
        </View>
      </View>
    );
  }

  const accept = () => {
    app.acceptInvite(payload.name, payload.color);
    router.replace("/");
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: insets.top + 24,
      }}
    >
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: 32 + insets.bottom,
          gap: 18,
        }}
      >
        <View style={{ alignItems: "center", paddingTop: 24 }}>
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 13,
              color: colors.mutedForeground,
              letterSpacing: 0.6,
              textTransform: "uppercase",
            }}
          >
            Family invite
          </Text>
          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 30,
              color: colors.foreground,
              marginTop: 4,
              letterSpacing: -0.8,
              textAlign: "center",
            }}
          >
            Welcome to Qoin Wealth
          </Text>
        </View>

        <Card>
          <View style={{ alignItems: "center", paddingVertical: 12, gap: 12 }}>
            <Avatar name={payload.name} color={payload.color} size={84} />
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 22,
                color: colors.foreground,
              }}
            >
              Hi {payload.name}
            </Text>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 15,
                color: colors.mutedForeground,
                textAlign: "center",
                lineHeight: 22,
                maxWidth: 320,
              }}
            >
              Tap join to start learning about money and earning coins for the
              tasks you finish.
            </Text>
          </View>
        </Card>

        <View style={{ gap: 10 }}>
          <Button
            label={`Join as ${payload.name}`}
            onPress={accept}
            iconLeft={
              <Feather
                name="check"
                size={16}
                color={colors.primaryForeground}
              />
            }
          />
          <Button
            label="Not now"
            variant="ghost"
            onPress={() => router.replace("/")}
          />
        </View>

        <Card>
          <View style={{ flexDirection: "row", gap: 10 }}>
            <Feather
              name="info"
              size={16}
              color={colors.mutedForeground}
              style={{ marginTop: 2 }}
            />
            <Text
              style={{
                flex: 1,
                fontFamily: "Inter_400Regular",
                fontSize: 13,
                color: colors.mutedForeground,
                lineHeight: 19,
              }}
            >
              This will set up this device as {payload.name}&apos;s. You can
              switch out of kid mode later if a grown-up enters their PIN.
            </Text>
          </View>
        </Card>
      </ScrollView>
    </View>
  );
}

