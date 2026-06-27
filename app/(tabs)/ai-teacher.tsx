import React from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text } from "@/components/tw";
import { Ionicons } from "@expo/vector-icons";

export default function AITeacherScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View className="flex-1 items-center justify-center gap-4">
        <Ionicons name="sparkles" size={64} color="#6C4EF5" />
        <Text className="font-poppins-bold text-[24px] text-[#0D132B]">
          AI Teacher
        </Text>
        <Text className="font-poppins-regular text-base text-[#6B7280] text-center px-8">
          Your AI-powered video teacher sessions will appear here.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
