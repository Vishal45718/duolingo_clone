import React from "react";
import { StyleSheet, TouchableOpacity, Alert, Image as RNImage } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text } from "@/components/tw";
import { Image } from "@/components/tw/image";
import { images } from "@/constants/images";
import { useClerk, useUser } from "@clerk/expo";
import { useRouter, Redirect } from "expo-router";
import { useUserStore } from "@/store/useUserStore";
import { getLanguageById } from "@/data/languages";

export default function HomeScreen() {
  const { user } = useUser();
  const { signOut } = useClerk();
  const router = useRouter();
  const { selectedLanguageId, clearState } = useUserStore();

  if (!selectedLanguageId) {
    return <Redirect href="/language-selection" />;
  }

  const selectedLanguage = getLanguageById(selectedLanguageId);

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
      <View className="flex-row items-center justify-between px-6 pt-2 pb-4 border-b border-[#F3F4F6]">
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

        <View className="flex-row items-center gap-3">
          {selectedLanguage && (
            <TouchableOpacity
              style={styles.headerLangBadge}
              activeOpacity={0.7}
              onPress={() => router.push("/language-selection")}
            >
              <View style={styles.flagWrapperMini}>
                <RNImage
                  source={{ uri: selectedLanguage.flag }}
                  style={styles.flagImage}
                  resizeMode="cover"
                />
              </View>
              <Text className="text-xs text-[#9CA3AF] ml-1">▼</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.signOutButton}
            activeOpacity={0.7}
            onPress={handleSignOut}
          >
            <Text className="font-poppins-semibold text-xs text-[#6C4EF5]">
              Sign Out
            </Text>
          </TouchableOpacity>
        </View>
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

        {selectedLanguage && (
          <View style={styles.courseCard} className="w-full mt-6">
            <View style={styles.flagWrapper}>
              <RNImage
                source={{ uri: selectedLanguage.flag }}
                style={styles.flagImage}
                resizeMode="cover"
              />
            </View>
            <View className="flex-1 ml-4">
              <Text className="font-poppins-semibold text-[11px] text-[#6C4EF5] uppercase tracking-widest">
                Current Course
              </Text>
              <Text className="font-poppins-bold text-[18px] text-[#0D132B] mt-0.5">
                {selectedLanguage.name}
              </Text>
              <Text className="font-poppins-regular text-xs text-[#6B7280] mt-0.5">
                {selectedLanguage.totalUnits} Units • {selectedLanguage.learners || "0"} learners
              </Text>
            </View>
          </View>
        )}

        <Text className="font-poppins-regular text-base text-[#6B7280] text-center mt-6 leading-6">
          Ready to learn something new today?
        </Text>

        {/* Navigate to language selection */}
        <TouchableOpacity
          style={styles.languageBtn}
          activeOpacity={0.8}
          onPress={() => router.push("/language-selection")}
        >
          <Text className="font-poppins-semibold text-[15px] text-[#FFFFFF]">
            🌍  Change Language
          </Text>
        </TouchableOpacity>

        {/* Clear language state for testing */}
        <TouchableOpacity
          style={[styles.signOutButton, { marginTop: 16 }]}
          activeOpacity={0.7}
          onPress={clearState}
        >
          <Text className="font-poppins-semibold text-sm text-[#FF4D4F]">
            Clear Language State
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
  headerLangBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F6F7FB",
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
  },
  flagWrapperMini: {
    width: 22,
    height: 22,
    borderRadius: 11,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F6F7FB",
  },
  courseCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1.5,
    borderColor: "#F3F4F6",
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  flagWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    backgroundColor: "#F6F7FB",
  },
  flagImage: {
    width: "100%",
    height: "100%",
  },
});

