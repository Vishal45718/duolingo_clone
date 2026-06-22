import React from "react";
import { StyleSheet, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text } from "@/components/tw";
import { Image } from "@/components/tw/image";
import { images } from "@/constants/images";
import { useClerk, useUser } from "@clerk/expo";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const { user } = useUser();
  const { signOut } = useClerk();
  const router = useRouter();

  const handleSignOut = async () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          await signOut();
          router.replace("/");
        },
      },
    ]);
  };

  const displayName =
    user?.firstName ||
    user?.emailAddresses?.[0]?.emailAddress?.split("@")[0] ||
    "Learner";

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 pt-2 pb-4">
        <View className="flex-row items-center gap-2">
          <Image
            source={images.mascotLogo}
            style={{ width: 28, height: 28 }}
            resizeMode="contain"
          />
          <Text className="font-poppins-bold text-xl text-[#0D132B] tracking-tight">
            muolingo
          </Text>
        </View>
        <TouchableOpacity
          style={styles.signOutButton}
          activeOpacity={0.7}
          onPress={handleSignOut}
        >
          <Text className="font-poppins-semibold text-sm text-[#6C4EF5]">
            Sign Out
          </Text>
        </TouchableOpacity>
      </View>

      {/* Welcome content */}
      <View className="flex-1 px-6 justify-center items-center">
        <Image
          source={images.mascotWelcome}
          style={{ width: 180, height: 180 }}
          resizeMode="contain"
        />

        <Text className="font-poppins-bold text-[28px] text-[#0D132B] text-center mt-6">
          Welcome back,{"\n"}
          <Text className="text-[#6C4EF5]">{displayName}! 🎉</Text>
        </Text>

        <Text className="font-poppins-regular text-base text-[#6B7280] text-center mt-3 leading-6">
          Ready to learn something new today?
        </Text>

        {/* Navigate to language selection */}
        <TouchableOpacity
          style={styles.languageBtn}
          activeOpacity={0.8}
          onPress={() => router.push("/language-selection")}
        >
          <Text className="font-poppins-semibold text-[15px] text-[#FFFFFF]">
            🌍  Choose a language
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  signOutButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
  },
  languageBtn: {
    marginTop: 28,
    backgroundColor: "#6C4EF5",
    borderRadius: 50,
    paddingVertical: 15,
    paddingHorizontal: 32,
    alignItems: "center",
    shadowColor: "#6C4EF5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
});
