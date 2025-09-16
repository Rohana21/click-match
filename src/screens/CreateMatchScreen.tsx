import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { theme } from '@/theme/theme';
import { useMatches } from '@/contexts/MatchesContext';

export default function CreateMatchScreen() {
  const { addMatch } = useMatches();
  const [title, setTitle] = useState('Friendly at Community Field');
  const [date, setDate] = useState(
    new Date(Date.now() + 3 * 3600_000).toISOString().slice(0, 16)
  );
  const [locationName, setLocationName] = useState('Community Field');
  const [skillLevel, setSkillLevel] = useState<
    'Beginner' | 'Intermediate' | 'Advanced'
  >('Intermediate');
  const [maxPlayers, setMaxPlayers] = useState('10');

  const handleCreate = () => {
    const match = {
      id: Math.random().toString(36).slice(2),
      title,
      time: new Date(date).toISOString(),
      locationName,
      latitude: 37.77,
      longitude: -122.42,
      skillLevel,
      maxPlayers: Number(maxPlayers) || 10,
      reservedPlayers: 0,
    };
    addMatch(match);
    Alert.alert('Created', 'Your match has been created.');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>צור משחק</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder='כותרת'
        placeholderTextColor={theme.colors.mutedText}
      />
      <TextInput
        style={styles.input}
        value={date}
        onChangeText={setDate}
        placeholder='YYYY-MM-DDTHH:mm'
        placeholderTextColor={theme.colors.mutedText}
      />
      <TextInput
        style={styles.input}
        value={locationName}
        onChangeText={setLocationName}
        placeholder='מיקום'
        placeholderTextColor={theme.colors.mutedText}
      />
      <TextInput
        style={styles.input}
        value={skillLevel}
        onChangeText={t =>
          setSkillLevel(
            ((['Beginner', 'Intermediate', 'Advanced'] as const).includes(
              t as any
            )
              ? t
              : 'Intermediate') as any
          )
        }
        placeholder='רמת מיומנות'
        placeholderTextColor={theme.colors.mutedText}
      />
      <TextInput
        style={styles.input}
        value={maxPlayers}
        onChangeText={setMaxPlayers}
        placeholder='מספר שחקנים מקסימלי'
        keyboardType='numeric'
        placeholderTextColor={theme.colors.mutedText}
      />
      <TouchableOpacity
        style={styles.btn}
        onPress={handleCreate}>
        <Text style={styles.btnText}>צור</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: theme.colors.background },
  title: {
    color: theme.colors.text,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: theme.spacing.lg,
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
});
