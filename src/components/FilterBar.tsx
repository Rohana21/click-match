import React from 'react';
import { View, TextInput, StyleSheet, Text } from 'react-native';
import { theme } from '@/theme/theme';

type Props = {
  query: string;
  onQueryChange: (q: string) => void;
  date: string | undefined;
  onDateChange: (d?: string) => void;
  skill: 'All' | 'Beginner' | 'Intermediate' | 'Advanced';
  onSkillChange: (s: 'All' | 'Beginner' | 'Intermediate' | 'Advanced') => void;
};

export default function FilterBar({
  query,
  onQueryChange,
  date,
  onDateChange,
  skill,
  onSkillChange,
}: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        value={query}
        onChangeText={onQueryChange}
        placeholder='חפש לפי מיקום או כותרת'
        placeholderTextColor={theme.colors.mutedText}
        style={styles.input}
      />
      <View style={styles.row}>
        <TextInput
          value={date}
          onChangeText={onDateChange}
          placeholder='YYYY-MM-DD'
          placeholderTextColor={theme.colors.mutedText}
          style={[styles.input, styles.half]}
        />
        <TextInput
          value={skill}
          onChangeText={t =>
            onSkillChange(
              (
                ['All', 'Beginner', 'Intermediate', 'Advanced'] as const
              ).includes(t as any)
                ? (t as any)
                : 'All'
            )
          }
          placeholder='מיומנות (הכל/מתחיל/בינוני/מתקדם)'
          placeholderTextColor={theme.colors.mutedText}
          style={[styles.input, styles.half]}
        />
      </View>
      <Text style={styles.hint}>טיפ: הקש על כרטיס כדי לצפות ולהזמין</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.radii.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.lg,
  },
  row: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  input: {
    backgroundColor: '#0f172a',
    color: theme.colors.text,
    borderRadius: theme.radii.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 10,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  half: {
    flex: 1,
  },
  hint: {
    color: theme.colors.mutedText,
    fontSize: 12,
  },
});
