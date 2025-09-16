import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '@/theme/theme';
import { useMatches } from '@/contexts/MatchesContext';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'MatchDetails'>;

export default function MatchDetailsScreen({ route, navigation }: Props) {
  const { matches, reserveSpot, myMatches } = useMatches();
  const match = useMemo(
    () => matches.find(m => m.id === route.params.matchId),
    [matches, route.params.matchId]
  );
  if (!match) return null;
  const spotsLeft = match.maxPlayers - match.reservedPlayers;
  const isJoined = myMatches.includes(match.id);

  const handleReserve = () => {
    reserveSpot(match.id);
    navigation.replace('ReservationConfirmation', { matchId: match.id });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{match.title}</Text>
      <Text style={styles.meta}>
        שעה: {new Date(match.time).toLocaleString()}
      </Text>
      <Text style={styles.meta}>מיקום: {match.locationName}</Text>
      <Text style={styles.meta}>מיומנות: {match.skillLevel}</Text>
      <Text style={styles.meta}>
        שחקנים: {match.reservedPlayers}/{match.maxPlayers}
      </Text>
      {match.price ? (
        <Text style={styles.meta}>מחיר: ₪{match.price.toFixed(2)}</Text>
      ) : null}
      {match.notes ? (
        <Text style={styles.meta}>הערות: {match.notes}</Text>
      ) : null}

      <TouchableOpacity
        disabled={spotsLeft <= 0 || isJoined}
        onPress={handleReserve}
        style={[styles.btn, (spotsLeft <= 0 || isJoined) && { opacity: 0.6 }]}>
        <Text style={styles.btnText}>
          {isJoined ? 'הוזמן' : spotsLeft > 0 ? 'שמור מקום' : 'מלא'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: theme.colors.background },
  title: {
    color: theme.colors.text,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: theme.spacing.md,
  },
  meta: { color: theme.colors.mutedText, marginTop: 6 },
  btn: {
    backgroundColor: theme.colors.primary,
    padding: 14,
    borderRadius: theme.radii.md,
    marginTop: theme.spacing.xl,
  },
  btnText: {
    color: theme.colors.white,
    textAlign: 'center',
    fontWeight: '700',
  },
});
