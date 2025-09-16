import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '@/theme/theme';
import { Match } from '@/contexts/MatchesContext';

type Props = {
  match: Match;
  onPress?: () => void;
};

export default function MatchCard({ match, onPress }: Props) {
  const spotsLeft = match.maxPlayers - match.reservedPlayers;
  const date = new Date(match.time);
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.card}
      activeOpacity={0.8}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{match.title}</Text>
        <Text
          style={[
            styles.badge,
            styles[
              match.skillLevel.toLowerCase() as
                | 'beginner'
                | 'intermediate'
                | 'advanced'
            ],
          ]}>
          {match.skillLevel}
        </Text>
      </View>
      <Text style={styles.meta}>{date.toLocaleString()}</Text>
      <Text style={styles.meta}>{match.locationName}</Text>
      <View style={styles.footerRow}>
        <Text style={styles.spots}>{spotsLeft} מקומות נותרו</Text>
        <Text style={styles.players}>
          {match.reservedPlayers}/{match.maxPlayers}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.radii.lg,
    marginBottom: theme.spacing.lg,
    gap: 6,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    paddingRight: theme.spacing.md,
  },
  badge: {
    color: theme.colors.white,
    fontSize: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: theme.radii.md,
    overflow: 'hidden',
  },
  beginner: { backgroundColor: '#22c55e' },
  intermediate: { backgroundColor: '#f59e0b' },
  advanced: { backgroundColor: '#ef4444' },
  meta: {
    color: theme.colors.mutedText,
    fontSize: 13,
  },
  footerRow: {
    marginTop: theme.spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  spots: {
    color: theme.colors.white,
    fontWeight: '600',
  },
  players: {
    color: theme.colors.mutedText,
  },
});
