import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useMatches } from '@/contexts/MatchesContext';
import { theme } from '@/theme/theme';

export default function MyMatchesScreen() {
  const { matches, myMatches } = useMatches();
  const upcoming = matches.filter(m => myMatches.includes(m.id));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>המשחקים שלי</Text>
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: theme.colors.background },
  title: { color: theme.colors.text, fontSize: 24, fontWeight: '800' },
  meta: { color: theme.colors.mutedText, marginTop: 6 },
  item: { color: theme.colors.text, marginTop: 6 },
});
