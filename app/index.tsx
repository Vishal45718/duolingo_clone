import { ActivityIndicator, StyleSheet, View } from "react-native";
import { Redirect } from "expo-router";
import { useAuth } from "@clerk/expo";
import { useUserStore } from "@/store/useUserStore";

export default function Index() {
  const { isSignedIn, isLoaded } = useAuth();
  const { selectedLanguageId, _hasHydrated } = useUserStore();

  // Wait for Clerk and Zustand to finish loading
  if (!isLoaded || !_hasHydrated) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6C4EF5" />
      </View>
    );
  }

  // Authenticated → go to home, otherwise → onboarding
  if (isSignedIn) {
    if (!selectedLanguageId) {
      return <Redirect href="/language-selection" />;
    }
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/onboarding" />;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
});