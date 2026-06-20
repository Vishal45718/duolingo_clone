import { Text, View, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Lingua
      </Text>
      <Link href="/onboarding" style={styles.link}>
        <Text style={styles.linkText}>Go to Onboarding</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F6F7FB",
  },
  text: {
    fontFamily: "Poppins-Bold",
    fontSize: 32,
    color: "#6C4EF5",
    textAlign: "center",
  },
  link: {
    marginTop: 32,
  },
  linkText: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    color: "#21C16B",
  },
});