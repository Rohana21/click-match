import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { theme } from '@/theme/theme';
import { useAuth } from '@/contexts/AuthContext';

export default function LoginScreen() {
  const { loginWithEmail, loginWithProvider } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    await loginWithEmail(email, password);
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ברוכים השבים</Text>
      <TextInput
        placeholder='אימייל'
        placeholderTextColor={theme.colors.mutedText}
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        placeholder='סיסמה'
        placeholderTextColor={theme.colors.mutedText}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />
      <TouchableOpacity
        style={[styles.btn, loading && { opacity: 0.7 }]}
        disabled={loading}
        onPress={handleLogin}>
        <Text style={styles.btnText}>{loading ? 'מתחבר...' : 'התחבר'}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.btn, styles.google]}
        onPress={() => loginWithProvider('google')}>
        <Text style={styles.btnText}>המשך עם Google</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.btn, styles.apple]}
        onPress={() => loginWithProvider('apple')}>
        <Text style={styles.btnText}>המשך עם Apple</Text>
      </TouchableOpacity>
      <Text style={styles.link}>
        אין חשבון? השתמש בכל אימייל כדי לדמות הרשמה באפליקציה.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  title: {
    color: theme.colors.text,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: theme.spacing.xl,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#0f172a',
    color: theme.colors.text,
    padding: 14,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.md,
  },
  btn: {
    backgroundColor: theme.colors.primary,
    padding: 14,
    borderRadius: theme.radii.md,
    marginTop: theme.spacing.md,
  },
  btnText: {
    color: theme.colors.white,
    textAlign: 'center',
    fontWeight: '700',
  },
  google: { backgroundColor: '#ea4335' },
  apple: { backgroundColor: '#111827' },
  link: {
    color: theme.colors.mutedText,
    textAlign: 'center',
    marginTop: theme.spacing.lg,
  },
});
