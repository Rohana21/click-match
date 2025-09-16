import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '@/theme/theme';
import { useAuth } from '@/contexts/AuthContext';
import { useMatches } from '@/contexts/MatchesContext';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { myMatches, matches } = useMatches();
  const upcoming = matches.filter(m => myMatches.includes(m.id));
  const past: typeof upcoming = [];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{user?.name ?? 'אורח'}</Text>
      <Text style={styles.meta}>{user?.email}</Text>
      <Text style={styles.meta}>מיומנות: {user?.skillLevel ?? 'לא זמין'}</Text>

      <Text style={styles.section}>המשחקים הקרובים שלי</Text>
      {upcoming.length === 0 ? (
        <Text style={styles.meta}>אין הזמנות עדיין.</Text>
      ) : (
        upcoming.map(m => (
          <Text
            key={m.id}
            style={styles.item}>
            • {m.title} - {new Date(m.time).toLocaleString()}
          </Text>
        ))
      )}

      <Text style={styles.section}>משחקים קודמים</Text>
      {past.length === 0 ? (
        <Text style={styles.meta}>אין משחקים קודמים.</Text>
      ) : (
        past.map(m => (
          <Text
            key={m.id}
            style={styles.item}>
            • {m.title}
          </Text>
        ))
      )}

      <TouchableOpacity
        style={styles.btn}
        onPress={logout}>
        <Text style={styles.btnText}>התנתק</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: theme.colors.background },
  title: { color: theme.colors.text, fontSize: 24, fontWeight: '800' },
  meta: { color: theme.colors.mutedText, marginTop: 6 },
  section: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: theme.spacing.xl,
  },
  item: { color: theme.colors.text, marginTop: 6 },
  btn: {
    backgroundColor: theme.colors.gray,
    padding: 12,
    borderRadius: theme.radii.md,
    marginTop: theme.spacing.xl,
  },
  btnText: {
    color: theme.colors.white,
    textAlign: 'center',
    fontWeight: '700',
  },
});
