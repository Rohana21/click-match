import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '@/theme/theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/RootNavigator';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'ReservationConfirmation'
>;

export default function ReservationConfirmationScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>אתה בפנים!</Text>
      <Text style={styles.subtitle}>המקום שלך הוזמן. נתראה במגרש.</Text>
      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.navigate('Main')}>
        <Text style={styles.btnText}>חזרה לעמוד הבית</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: theme.colors.background,
  },
  title: { color: theme.colors.text, fontSize: 28, fontWeight: '800' },
  subtitle: {
    color: theme.colors.mutedText,
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
  btn: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: theme.radii.md,
    marginTop: theme.spacing.xl,
    width: '100%',
  },
  btnText: {
    color: theme.colors.white,
    textAlign: 'center',
    fontWeight: '700',
  },
});
