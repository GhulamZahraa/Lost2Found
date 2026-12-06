import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { ADMIN_EMAIL, parsePucitEmail, useApp } from "../../context/AppContext";

export default function RegisterScreen() {
  const router = useRouter();
  const { users } = useApp();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [showFullTerms, setShowFullTerms] = useState(false);

  const handleProceedToVerify = () => {
    const cleanEmail = email.trim().toLowerCase();

    if (cleanEmail === ADMIN_EMAIL) {
      Alert.alert(
        "Admin Account",
        "This administrator account is already pre-configured. Please use the Login screen.",
      );
      return;
    }

    const parsed = parsePucitEmail(cleanEmail);

    if (!parsed.valid) {
      Alert.alert(
        "PUCIT Email Required",
        "Only valid PUCIT student (e.g. bcsf24m001@pucit.edu.pk) or faculty (e.g. name.surname@pucit.edu.pk) emails are allowed.",
      );
      return;
    }

    const alreadyExists = users.find((u) => u.email === cleanEmail);
    if (alreadyExists) {
      Alert.alert(
        "Already Registered",
        alreadyExists.isSuspended
          ? "This email is permanently suspended."
          : "This email is already registered. Please login.",
      );
      return;
    }

    if (password.length < 6) {
      Alert.alert("Weak Password", "Password must be at least 6 characters.");
      return;
    }

    if (!agreedTerms) {
      Alert.alert(
        "Terms Required",
        "Please read and agree to the Terms & Conditions before continuing.",
      );
      return;
    }

    router.push({
      pathname: "/(auth)/verify",
      params: {
        email: cleanEmail,
        role: parsed.role,
        campus: parsed.campus,
      },
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Verify your PUCIT identity to join</Text>

      <View style={styles.card}>
        <Text style={styles.label}>PUCIT Official Email</Text>
        <TextInput
          style={styles.input}
          placeholder="bcsf24m001@pucit.edu.pk"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Create Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Minimum 6 characters"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* Terms & Conditions Section with Read More */}
        <View style={styles.termsBox}>
          <Pressable
            style={styles.checkboxRow}
            onPress={() => setAgreedTerms(!agreedTerms)}
          >
            <View
              style={[styles.checkbox, agreedTerms && styles.checkboxChecked]}
            >
              {agreedTerms && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.termsSummary}>
              I agree to the Lost2Found Terms & Conditions.
            </Text>
          </Pressable>

          {showFullTerms && (
            <View style={styles.fullTermsContainer}>
              <Text style={styles.fullTermsText}>
                1. Only genuine lost and found items within PUCIT campuses may
                be posted.{"\n"}
                2. Uploading inappropriate, offensive, spam, or misleading
                content will result in permanent suspension of your
                @pucit.edu.pk account forever.{"\n"}
                3. Your roll number is kept private; only your chosen unique
                username will be visible on public posts.
              </Text>
            </View>
          )}

          <Pressable onPress={() => setShowFullTerms(!showFullTerms)}>
            <Text style={styles.readMoreText}>
              {showFullTerms ? "Show less ▲" : "Read more ▼"}
            </Text>
          </Pressable>
        </View>

        <Pressable style={styles.primaryBtn} onPress={handleProceedToVerify}>
          <Text style={styles.primaryBtnText}>Send Verification Code</Text>
        </Pressable>

        <Pressable style={styles.linkBtn} onPress={() => router.back()}>
          <Text style={styles.linkText}>
            Already have an account? <Text style={styles.linkBold}>Login</Text>
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#F8FAFC",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1E40AF",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 14,
    elevation: 2,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
    fontSize: 15,
    backgroundColor: "#F8FAFC",
  },
  termsBox: {
    backgroundColor: "#F1F5F9",
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: "#1E40AF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    backgroundColor: "#FFFFFF",
  },
  checkboxChecked: {
    backgroundColor: "#1E40AF",
  },
  checkmark: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 12,
  },
  termsSummary: {
    flex: 1,
    fontSize: 13,
    color: "#1E293B",
    fontWeight: "500",
  },
  fullTermsContainer: {
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#CBD5E1",
  },
  fullTermsText: {
    fontSize: 12,
    color: "#475569",
    lineHeight: 18,
  },
  readMoreText: {
    color: "#1E40AF",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 8,
    alignSelf: "flex-end",
  },
  primaryBtn: {
    backgroundColor: "#1E40AF",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },
  linkBtn: {
    marginTop: 16,
    alignItems: "center",
  },
  linkText: {
    color: "#475569",
    fontSize: 14,
  },
  linkBold: {
    color: "#1E40AF",
    fontWeight: "700",
  },
});
