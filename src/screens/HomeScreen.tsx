import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { theme } from '@/theme/theme';
import { useMatches } from '@/contexts/MatchesContext';
import MatchCard from '@/components/MatchCard';
import FilterBar from '@/components/FilterBar';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Main'>;

export default function HomeScreen({ navigation }: Props) {
  const { filtered } = useMatches();
  const [query, setQuery] = useState('');
  const [date, setDate] = useState<string | undefined>();
  const [skill, setSkill] = useState<
    'All' | 'Beginner' | 'Intermediate' | 'Advanced'
  >('All');

  const data = useMemo(
    () => filtered({ query, date, skillLevel: skill }),
    [filtered, query, date, skill]
  );

  return (
    <FlatList
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.container}
      data={data}
      keyExtractor={item => item.id}
      ListHeaderComponent={
        <>
          <Text style={styles.header}>מצא משחק</Text>
          <FilterBar
            query={query}
            onQueryChange={setQuery}
            date={date}
            onDateChange={setDate}
            skill={skill}
            onSkillChange={setSkill}
          />
        </>
      }
      renderItem={({ item }) => (
        <MatchCard
          match={item}
          onPress={() =>
            navigation.navigate('MatchDetails', { matchId: item.id })
          }
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: theme.spacing.xl },
  header: {
    color: theme.colors.text,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: theme.spacing.lg,
  },
});
