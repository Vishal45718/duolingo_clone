import { StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text } from "@/components/tw";
import { Image } from "@/components/tw/image";
import { images } from "@/constants/images";
import { useRouter } from "expo-router";

export default function OnboardingScreen() {
  const router = useRouter();

  const handleGetStarted = () => {
    // Navigate to sign-up/in or dashboard. For now, navigate home or auth.
    router.replace("/");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View className="flex-row items-center justify-center mt-4 gap-2">
        <Image 
          source={images.mascotLogo} 
          style={{ width: 28, height: 28 }}
          resizeMode="contain" 
        />
        <Text className="font-poppins-bold text-xl text-[#0D132B] tracking-tight">
          muolingo
        </Text>
      </View>

      {/* Main Content */}
      <View className="flex-1 px-6 pt-8 justify-between">
        <View>
          <Text className="font-poppins-bold text-3xl text-[#0D132B] leading-[38px]">
            Your AI language{"\n"}
            <Text className="text-[#6C4EF5]">teacher.</Text>
          </Text>

          <Text className="font-poppins-regular text-base text-[#6B7280] mt-3 leading-6">
            Real conversations, personalized lessons, anytime, anywhere.
          </Text>
        </View>

        {/* Mascot & Speech Bubbles Center Area */}
        <View className="relative w-full flex-1 justify-center items-center my-4">
          {/* Speech Bubble: ¡Hola! (Top Right) */}
          <View 
            className="absolute z-10 bg-white px-4 py-2 rounded-2xl border border-[#F3F4F6]"
            style={[styles.bubbleShadow, { right: "6%", top: "12%" }]}
          >
            <Text className="font-poppins-semibold text-sm text-[#6C4EF5]">
              ¡Hola!
            </Text>
          </View>

          {/* Speech Bubble: Hello! (Middle Left) */}
          <View 
            className="absolute z-10 bg-white px-4 py-2 rounded-2xl border border-[#F3F4F6]"
            style={[styles.bubbleShadow, { left: "4%", top: "38%" }]}
          >
            <Text className="font-poppins-semibold text-sm text-[#0D132B]">
              Hello!
            </Text>
          </View>

          {/* Mascot Image */}
          <Image 
            source={images.mascotWelcome} 
            style={{ width: 220, height: 260 }}
            resizeMode="contain" 
          />

          {/* Speech Bubble: 你好! (Bottom Right) */}
          <View 
            className="absolute z-10 bg-white px-4 py-2 rounded-2xl border border-[#F3F4F6]"
            style={[styles.bubbleShadow, { right: "6%", bottom: "20%" }]}
          >
            <Text className="font-poppins-semibold text-sm text-[#FF4D4F]">
              你好!
            </Text>
          </View>
        </View>

        {/* Bottom Button */}
        <View className="pb-8">
          <TouchableOpacity 
            style={styles.primaryButton}
            activeOpacity={0.8}
            onPress={handleGetStarted}
          >
            <Text className="font-poppins-semibold text-base text-white">
              Get Started
            </Text>
            <Text className="font-poppins-semibold text-base text-white absolute right-6">
              {'>'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  primaryButton: {
    backgroundColor: "#6C4EF5", // Lingua Purple
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: "center",
    justifyContent: "center",
  },
  bubbleShadow: {
    // Custom shadows for Speech Bubbles (Cross-platform compatibility)
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
});
