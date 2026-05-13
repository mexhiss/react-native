import { View, Text, Pressable } from "react-native";
import { useState, useEffect, useCallback } from "react";
import { useFocusEffect, useRouter } from "expo-router";

export default function ProfileScreen() {
  const [effectCount, setEffectCount] = useState(0);
  const [focusCount, setFocusCount] = useState(0);

  const router = useRouter();

  useEffect(() => {
    setEffectCount(1);
  }, []);

  useFocusEffect(
    useCallback(() => {
      console.log("SCREEN FOCUSED");
      setFocusCount((prev) => prev + 1);
    }, [])
  );

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", gap: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        Profile Screen
      </Text>

      <Text>useEffect: {effectCount}</Text>
      <Text>focusCount: {focusCount}</Text>

      <Pressable
        style={{ backgroundColor: "#0a84ff", padding: 12, borderRadius: 8 }}
        onPress={() => router.push("/home")}
      >
        <Text style={{ color: "white" }}>Go Home</Text>
      </Pressable>
    </View>
  );
}