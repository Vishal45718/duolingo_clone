import React, { useState } from "react";
import {
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text } from "@/components/tw";
import { Image } from "@/components/tw/image";
import { images } from "@/constants/images";
import { useRouter } from "expo-router";
import { useSignUp } from "@clerk/expo/legacy";
import { useSSO } from "@clerk/expo";
import * as WebBrowser from "expo-web-browser";
import VerificationModal from "@/components/VerificationModal";

export const useWarmUpBrowser = () => {
  React.useEffect(() => {
    void WebBrowser.warmUpAsync();
    return () => {
      void WebBrowser.coolDownAsync();
    };
  }, []);
};

export default function SignUpScreen() {
  const router = useRouter();
  const { signUp, setActive, isLoaded } = useSignUp();
  useWarmUpBrowser();
  const { startSSOFlow } = useSSO();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [verificationVisible, setVerificationVisible] = useState(false);
  const [verificationError, setVerificationError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const validateEmail = (emailStr: string) => {
    if (!emailStr.trim()) {
      setEmailError("Email address is required");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailStr)) {
      setEmailError("Please enter a valid email address");
      return false;
    }
    setEmailError("");
    return true;
  };

  const validatePassword = (passwordStr: string) => {
    if (!passwordStr) {
      setPasswordError("Password is required");
      return false;
    }
    if (passwordStr.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      return false;
    }
    setPasswordError("");
    return true;
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (emailError) setEmailError("");
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    if (passwordError) setPasswordError("");
  };

  const handleSignUp = async () => {
    if (!isLoaded) return;

    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);
    if (!isEmailValid || !isPasswordValid) return;

    setIsSubmitting(true);
    try {
      // Create the sign-up attempt with email and password
      await signUp.create({
        emailAddress: email,
        password,
      });

      // Send verification code to the email
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });

      // Show the verification modal
      setVerificationError("");
      setVerificationVisible(true);
    } catch (err: unknown) {
      const clerkError = err as {
        errors?: { message: string; longMessage?: string; code?: string }[];
      };
      const message =
        clerkError?.errors?.[0]?.longMessage ||
        clerkError?.errors?.[0]?.message ||
        "Sign up failed. Please try again.";

      // Map Clerk errors to field-specific messages
      const code = clerkError?.errors?.[0]?.code || "";
      if (code.includes("email")) {
        setEmailError(message);
      } else if (code.includes("password")) {
        setPasswordError(message);
      } else {
        Alert.alert("Sign Up Failed", message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerify = async (code: string) => {
    if (!isLoaded) return;
    setIsVerifying(true);
    setVerificationError("");

    try {
      // Attempt email code verification
      const result = await signUp.attemptEmailAddressVerification({ code });

      if (result.status === "complete") {
        // Activate the session and navigate to home
        await setActive({ session: result.createdSessionId });
        setVerificationVisible(false);
        router.replace("/home");
      } else {
        setVerificationError("Verification incomplete. Please try again.");
      }
    } catch (err: unknown) {
      const clerkError = err as {
        errors?: { message: string; longMessage?: string }[];
      };
      const message =
        clerkError?.errors?.[0]?.longMessage ||
        clerkError?.errors?.[0]?.message ||
        "Invalid code. Please try again.";
      setVerificationError(message);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (!isLoaded) return;
    try {
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setVerificationError("");
    } catch (err: unknown) {
      const clerkError = err as {
        errors?: { message: string }[];
      };
      const message =
        clerkError?.errors?.[0]?.message || "Failed to resend code.";
      setVerificationError(message);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const { createdSessionId, setActive: setSSOActive } = await startSSOFlow({
        strategy: "oauth_google",
      });

      if (createdSessionId && setSSOActive) {
        await setSSOActive({ session: createdSessionId });
        router.replace("/home");
      }
    } catch (err) {
      // User cancellation is treated as non-fatal, log the error quietly
      console.log("OAuth error or cancellation:", err);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.flex}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.7}
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.replace("/");
              }
            }}
          >
            <Text className="text-[#0D132B] font-poppins-semibold text-2xl">
              ‹
            </Text>
          </TouchableOpacity>

          {/* Title */}
          <View className="mt-2 mb-1">
            <Text className="font-poppins-bold text-[28px] text-[#0D132B] leading-[36px]">
              Create your account
            </Text>
            <Text className="font-poppins-regular text-base text-[#6B7280] mt-1">
              Start your language journey today ✨
            </Text>
          </View>

          {/* Mascot */}
          <View className="items-center my-4">
            <Image
              source={images.mascotAuth}
              style={{ width: 160, height: 160 }}
              resizeMode="contain"
            />
          </View>

          {/* Email Input */}
          <View
            style={[
              styles.inputWrapper,
              emailFocused && styles.inputWrapperFocused,
              emailError ? styles.inputWrapperError : null,
            ]}
          >
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="alex@gmail.com"
              placeholderTextColor="#9CA3AF"
              value={email}
              onChangeText={handleEmailChange}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
          {emailError ? (
            <Text style={styles.errorText}>{emailError}</Text>
          ) : null}

          {/* Password Input */}
          <View
            style={[
              styles.inputWrapper,
              styles.inputWrapperRow,
              { marginTop: 12 },
              passwordFocused && styles.inputWrapperFocused,
              passwordError ? styles.inputWrapperError : null,
            ]}
          >
            <View style={styles.passwordLeft}>
              <Text style={styles.inputLabel}>Password</Text>
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor="#9CA3AF"
                value={password}
                onChangeText={handlePasswordChange}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
            <TouchableOpacity
              style={styles.eyeButton}
              activeOpacity={0.7}
              onPress={() => setShowPassword((prev) => !prev)}
            >
              <Text style={styles.eyeIcon}>{showPassword ? "🙈" : "👁"}</Text>
            </TouchableOpacity>
          </View>
          {passwordError ? (
            <Text style={styles.errorText}>{passwordError}</Text>
          ) : null}

          {/* Sign Up Button */}
          <TouchableOpacity
            style={[
              styles.primaryButton,
              isSubmitting && styles.primaryButtonDisabled,
            ]}
            activeOpacity={0.85}
            onPress={handleSignUp}
            disabled={isSubmitting}
          >
            <Text style={styles.primaryButtonText}>
              {isSubmitting ? "Creating account…" : "Sign Up"}
            </Text>
          </TouchableOpacity>

          {/* Divider */}
          <View className="flex-row items-center my-5">
            <View style={styles.dividerLine} />
            <Text className="font-poppins-regular text-sm text-[#9CA3AF] mx-3">
              or continue with
            </Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Buttons — Google only (enabled in Clerk dashboard) */}
          <View className="gap-3">
            <TouchableOpacity
              style={styles.socialButton}
              activeOpacity={0.8}
              onPress={handleGoogleSignIn}
            >
              <Text style={styles.googleIcon}>G</Text>
              <Text style={styles.socialButtonText}>Continue with Google</Text>
            </TouchableOpacity>
          </View>

          {/* Log In Link */}
          <View className="flex-row justify-center mt-8 mb-4">
            <Text className="font-poppins-regular text-sm text-[#6B7280]">
              Already have an account?{" "}
            </Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.replace("/(auth)/sign-in")}
            >
              <Text className="font-poppins-semibold text-sm text-[#6C4EF5]">
                Log in
              </Text>
            </TouchableOpacity>
          </View>

          {/* Required for Clerk bot protection */}
          <View nativeID="clerk-captcha" />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Verification Modal */}
      <VerificationModal
        visible={verificationVisible}
        email={email}
        onClose={() => setVerificationVisible(false)}
        onVerify={handleVerify}
        onResend={handleResend}
        error={verificationError}
        isLoading={isVerifying}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: -6,
    marginBottom: 4,
  },
  inputWrapper: {
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
  },
  inputWrapperRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  inputWrapperFocused: {
    borderColor: "#6C4EF5",
  },
  inputWrapperError: {
    borderColor: "#FF4D4F",
  },
  errorText: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: "#FF4D4F",
    marginTop: 6,
    marginLeft: 4,
  },
  inputLabel: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: "#9CA3AF",
    marginBottom: 2,
  },
  input: {
    fontFamily: "Poppins-Medium",
    fontSize: 15,
    color: "#0D132B",
    padding: 0,
    margin: 0,
  },
  passwordLeft: {
    flex: 1,
  },
  eyeButton: {
    padding: 4,
    marginLeft: 8,
  },
  eyeIcon: {
    fontSize: 18,
  },
  primaryButton: {
    backgroundColor: "#6C4EF5",
    borderRadius: 16,
    paddingVertical: 17,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    shadowColor: "#6C4EF5",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  primaryButtonDisabled: {
    opacity: 0.6,
  },
  primaryButtonText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 16,
    color: "#FFFFFF",
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E7EB",
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: "#FFFFFF",
    gap: 14,
  },
  googleIcon: {
    width: 28,
    fontFamily: "Poppins-Bold",
    fontSize: 20,
    color: "#EA4335",
    textAlign: "center",
  },
  socialButtonText: {
    fontFamily: "Poppins-Medium",
    fontSize: 15,
    color: "#0D132B",
  },
});
