import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { theme } from '@/theme/theme';
import { useAuth } from '@/contexts/AuthContext';

export default function OnboardingScreen() {
  const { completeOnboarding } = useAuth();
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?q=80&w=1600&auto=format&fit=crop',
        }}
        style={styles.hero}
      />
      <Text style={styles.title}>Click Match</Text>
      <Text style={styles.subtitle}>
        גלה ושמור מקומות במשחקי כדורגל ידידותיים בקרבת מקום.
      </Text>
      <TouchableOpacity
        style={styles.cta}
        onPress={completeOnboarding}>
        <Text style={styles.ctaText}>בואו נתחיל</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.background,
  },
  hero: {
    width: '100%',
    height: 240,
    borderRadius: theme.radii.lg,
    marginBottom: theme.spacing.xl,
  },
  title: { color: theme.colors.text, fontSize: 32, fontWeight: '800' },
  subtitle: {
    color: theme.colors.mutedText,
    textAlign: 'center',
    marginTop: theme.spacing.md,
  },
  cta: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: theme.radii.lg,
    marginTop: theme.spacing.xl,
    width: '100%',
  },
  ctaText: {
    color: theme.colors.white,
    textAlign: 'center',
    fontWeight: '700',
  },
});
