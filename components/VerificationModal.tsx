import React, { useRef, useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Keyboard,
  ActivityIndicator,
} from "react-native";

interface VerificationModalProps {
  visible: boolean;
  email: string;
  onClose: () => void;
  /** Called with the 6-digit code when the user fills it in */
  onVerify: (code: string) => Promise<void>;
  /** Called when the user taps "Resend code" */
  onResend: () => Promise<void>;
  /** Error message from Clerk to display */
  error?: string;
  /** Whether a verification request is in-flight */
  isLoading?: boolean;
}

export default function VerificationModal({
  visible,
  email,
  onClose,
  onVerify,
  onResend,
  error,
  isLoading = false,
}: VerificationModalProps) {
  const [code, setCode] = useState<string[]>(["", "", "", "", "", ""]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  // Reset and focus first input when modal opens
  useEffect(() => {
    if (visible) {
      setCode(["", "", "", "", "", ""]);
      setIsSubmitting(false);
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 300);
    }
  }, [visible]);

  const handleResend = async () => {
    try {
      await onResend();
    } catch {
      // errors shown via the error prop
    }
  };

  const submitCode = async (fullCode: string) => {
    if (isSubmitting || isLoading) return;
    setIsSubmitting(true);
    Keyboard.dismiss();
    try {
      await onVerify(fullCode);
    } catch {
      // errors shown via the error prop
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (text: string, index: number) => {
    // Only accept single digit
    const digit = text.replace(/[^0-9]/g, "").slice(-1);
    const newCode = [...code];
    newCode[index] = digit;
    setCode(newCode);

    if (digit && index < 5) {
      // Move to next input
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all 6 digits are filled
    if (digit && index === 5) {
      const fullCode = newCode.join("");
      if (fullCode.length === 6) {
        submitCode(fullCode);
      }
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === "Backspace" && !code[index] && index > 0) {
      // Move back on backspace if current cell is empty
      inputRefs.current[index - 1]?.focus();
      const newCode = [...code];
      newCode[index - 1] = "";
      setCode(newCode);
    }
  };

  const maskedEmail = email
    ? email.replace(/(.{2})(.*)(@.*)/, "$1***$3")
    : "your email";

  const busy = isSubmitting || isLoading;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.overlay}
      >
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={Keyboard.dismiss}
        />

        <View style={styles.sheet}>
          {/* Handle bar */}
          <View style={styles.handle} />

          {/* Email Icon */}
          <View style={styles.iconWrapper}>
            <Text style={styles.iconEmoji}>📧</Text>
          </View>

          {/* Title */}
          <Text style={styles.title}>Check your email</Text>
          <Text style={styles.subtitle}>
            We sent a 6-digit code to{"\n"}
            <Text style={styles.emailText}>{maskedEmail}</Text>
          </Text>

          {/* OTP Inputs */}
          <View style={styles.otpRow}>
            {code.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => {
                  inputRefs.current[index] = ref;
                }}
                style={[
                  styles.otpInput,
                  digit ? styles.otpInputFilled : null,
                  error ? styles.otpInputError : null,
                ]}
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
                onKeyPress={({ nativeEvent }) =>
                  handleKeyPress(nativeEvent.key, index)
                }
                keyboardType="number-pad"
                maxLength={1}
                textAlign="center"
                selectTextOnFocus
                caretHidden
                editable={!busy}
              />
            ))}
          </View>

          {/* Error message */}
          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          {/* Loading indicator */}
          {busy ? (
            <ActivityIndicator
              size="small"
              color="#6C4EF5"
              style={styles.loader}
            />
          ) : null}

          {/* Resend */}
          <Text style={styles.resendText}>
            Didn&apos;t receive it?{" "}
            <Text style={styles.resendLink} onPress={handleResend}>
              Resend code
            </Text>
          </Text>

          {/* Bottom spacer for keyboard */}
          <View style={styles.bottomSpacer} />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(13, 19, 43, 0.5)",
  },
  sheet: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 12,
    alignItems: "center",
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E5E7EB",
    marginBottom: 28,
  },
  iconWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#F0ECFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  iconEmoji: {
    fontSize: 32,
  },
  title: {
    fontFamily: "Poppins-Bold",
    fontSize: 22,
    color: "#0D132B",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 32,
  },
  emailText: {
    fontFamily: "Poppins-SemiBold",
    color: "#0D132B",
  },
  otpRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  otpInput: {
    width: 48,
    height: 56,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    backgroundColor: "#F6F7FB",
    fontFamily: "Poppins-Bold",
    fontSize: 22,
    color: "#0D132B",
    textAlign: "center",
  },
  otpInputFilled: {
    borderColor: "#6C4EF5",
    backgroundColor: "#F0ECFF",
  },
  otpInputError: {
    borderColor: "#FF4D4F",
    backgroundColor: "#FFF5F5",
  },
  errorText: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: "#FF4D4F",
    textAlign: "center",
    marginBottom: 8,
  },
  loader: {
    marginBottom: 12,
  },
  resendText: {
    fontFamily: "Poppins-Regular",
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
  },
  resendLink: {
    fontFamily: "Poppins-SemiBold",
    color: "#6C4EF5",
  },
  bottomSpacer: {
    height: 32,
  },
});
