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
import {
    ADMIN_EMAIL,
    ADMIN_PASSWORD,
    parsePucitEmail,
    useApp,
} from "../../context/AppContext";

export default function LoginScreen() {
  const router = useRouter();
  const { users, setCurrentUser } = useApp();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const cleanEmail = email.trim().toLowerCase();

    // 1. Direct Seeded Admin Login Check (No signup required even on first login)
    if (ADMIN_EMAIL && cleanEmail === ADMIN_EMAIL) {
      if (password !== ADMIN_PASSWORD) {
        Alert.alert("Invalid Credentials", "Incorrect administrator password.");
        return;
      }

      const adminUser = users.find((u) => u.email === ADMIN_EMAIL) || {
        email: ADMIN_EMAIL,
        username: "zahra_admin",
        role: "admin",
        campus: "All Campuses",
        dept: "Administration",
        isPrivate: true,
        isSuspended: false,
      };

      setCurrentUser(adminUser);
      router.replace("/(tabs)");
      return;
    }

    // 2. Normal Student / Faculty PUCIT Email Check
    const parsed = parsePucitEmail(cleanEmail);

    if (!parsed.valid) {
      Alert.alert(
        "Invalid Email",
        "Please use a valid @pucit.edu.pk student or faculty email.",
      );
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        "Invalid Password",
        "Password must be at least 6 characters.",
      );
      return;
    }

    const existingUser = users.find((u) => u.email === cleanEmail);

    if (!existingUser) {
      Alert.alert(
        "Account Not Found",
        "No account found with this email. Please sign up first.",
      );
      return;
    }

    if (existingUser.isSuspended) {
      Alert.alert(
        "Account Suspended",
        "This PUCIT email has been permanently suspended due to policy violations.",
      );
      return;
    }

    setCurrentUser(existingUser);
    router.replace("/(tabs)");
  };

  // Quick Demo Login helper (testing ke liye)
  const quickDemoLogin = (demoEmail) => {
    const demoUser = users.find((u) => u.email === demoEmail);
    if (demoUser) {
      if (demoUser.isSuspended) {
        Alert.alert("Suspended", "This account is suspended.");
        return;
      }
      setCurrentUser(demoUser);
      router.replace("/(tabs)");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.appTitle}>Lost2Found</Text>
      <Text style={styles.subtitle}>PUCIT Verified Lost & Found Portal</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. bcsf24m012@pucit.edu.pk"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Pressable style={styles.primaryBtn} onPress={handleLogin}>
          <Text style={styles.primaryBtnText}>Login</Text>
        </Pressable>

        <Pressable
          style={styles.linkBtn}
          onPress={() => router.push("/(auth)/register")}
        >
          <Text style={styles.linkText}>
            New here? <Text style={styles.linkBold}>Create an Account</Text>
          </Text>
        </Pressable>
      </View>

      {/* Quick Demo Buttons for Testing Screens */}
      <View style={styles.demoBox}>
        <Text style={styles.demoTitle}>Quick Demo Login (Testing):</Text>
        <View style={styles.demoRow}>
          <Pressable
            style={styles.demoBtn}
            onPress={() => quickDemoLogin("bcsf24m012@pucit.edu.pk")}
          >
            <Text style={styles.demoBtnText}>Student (Old)</Text>
          </Pressable>
          <Pressable
            style={styles.demoBtn}
            onPress={() => quickDemoLogin("bsef24a518@pucit.edu.pk")}
          >
            <Text style={styles.demoBtnText}>Student (New)</Text>
          </Pressable>
          {ADMIN_EMAIL ? (
            <Pressable
              style={[styles.demoBtn, { backgroundColor: "#0F172A" }]}
              onPress={() => quickDemoLogin(ADMIN_EMAIL)}
            >
              <Text style={styles.demoBtnText}>Admin</Text>
            </Pressable>
          ) : null}
        </View>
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
  appTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1E40AF",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    marginBottom: 24,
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
  primaryBtn: {
    backgroundColor: "#1E40AF",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 4,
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
  demoBox: {
    marginTop: 24,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#E2E8F0",
  },
  demoTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
    marginBottom: 8,
    textAlign: "center",
  },
  demoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  demoBtn: {
    flex: 1,
    backgroundColor: "#2563EB",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  demoBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
});
