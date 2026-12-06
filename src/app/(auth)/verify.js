import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useApp } from '../../context/AppContext';

export default function VerifyScreen() {
  const router = useRouter();
  const { email, role, campus } = useLocalSearchParams();
  const { users, setUsers, setCurrentUser } = useApp();

  const [otp, setOtp] = useState('');
  const [isEmailVerified, setIsEmailVerified] = useState(false);

  // Step 2 after OTP: Set unique username & department
  const [username, setUsername] = useState('');
  const [dept, setDept] = useState('BCS');

  const departments = ['BCS', 'BSE', 'BDS', 'BIT', 'BAI', 'BSC', 'Faculty'];

  const handleVerifyOtp = () => {
    // Abhi static demo ke liye '123456' accept kar rahe hain; Supabase jodne par real OTP check hoga
    if (otp.trim() === '123456') {
      setIsEmailVerified(true);
      Alert.alert('Verified!', 'Email verified. Now choose your unique public username.');
    } else {
      Alert.alert('Invalid Code', 'Enter 123456 for demo verification.');
    }
  };

  const handleCompleteSignup = () => {
    const cleanUsername = username.trim().toLowerCase();

    if (cleanUsername.length < 4 || cleanUsername.includes(' ')) {
      Alert.alert(
        'Invalid Username',
        'Username must be at least 4 characters with no spaces (e.g. hamza_99).'
      );
      return;
    }

    // Unique username check
    const usernameTaken = users.some((u) => u.username === cleanUsername);
    if (usernameTaken) {
      Alert.alert(
        'Username Taken',
        'This username is already in use. Please pick another unique username.'
      );
      return;
    }

    const newUser = {
      email,
      username: cleanUsername,
      role: role || 'student',
      campus: campus || 'Old Campus',
      dept,
      isPrivate: false,
      isSuspended: false,
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    router.replace('/(tabs)');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        {isEmailVerified ? 'Setup Your Identity' : 'Verify Your Email'}
      </Text>
      <Text style={styles.subtitle}>
        {isEmailVerified
          ? 'Your username is permanent and protects your roll number privacy'
          : `We sent a 6-digit code to ${email}`}
      </Text>

      <View style={styles.card}>
        {!isEmailVerified ? (
          <>
            <Text style={styles.infoBadge}>
              Detected Campus: {campus} ({role})
            </Text>

            <Text style={styles.label}>6-Digit Verification Code (Demo: 123456)</Text>
            <TextInput
              style={styles.otpInput}
              placeholder="123456"
              keyboardType="number-pad"
              maxLength={6}
              value={otp}
              onChangeText={setOtp}
            />

            <Pressable style={styles.primaryBtn} onPress={handleVerifyOtp}>
              <Text style={styles.primaryBtnText}>Verify Email Code</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={styles.label}>Choose Unique Username (Final)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. zahra_dev"
              autoCapitalize="none"
              value={username}
              onChangeText={setUsername}
            />

            <Text style={styles.label}>Select Department</Text>
            <View style={styles.chipRow}>
              {departments.map((d) => (
                <Pressable
                  key={d}
                  style={[styles.chip, dept === d && styles.chipActive]}
                  onPress={() => setDept(d)}
                >
                  <Text
                    style={[styles.chipText, dept === d && styles.chipTextActive]}
                  >
                    {d}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Pressable style={styles.primaryBtn} onPress={handleCompleteSignup}>
              <Text style={styles.primaryBtnText}>Finish & Enter App</Text>
            </Pressable>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#F8FAFC',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1E40AF',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 14,
    elevation: 2,
  },
  infoBadge: {
    backgroundColor: '#DBEAFE',
    color: '#1E40AF',
    padding: 8,
    borderRadius: 8,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  otpInput: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
    fontSize: 20,
    letterSpacing: 6,
    textAlign: 'center',
    backgroundColor: '#F8FAFC',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    fontSize: 15,
    backgroundColor: '#F8FAFC',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#F8FAFC',
  },
  chipActive: {
    backgroundColor: '#1E40AF',
    borderColor: '#1E40AF',
  },
  chipText: {
    fontSize: 13,
    color: '#334155',
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  primaryBtn: {
    backgroundColor: '#1E40AF',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});