import React from 'react';
import {
  NavigationContainer,
  DefaultTheme,
  Theme,
} from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import RootNavigator from '@/navigation/RootNavigator';
import { AuthProvider } from '@/contexts/AuthContext';
import { MatchesProvider } from '@/contexts/MatchesContext';
import { theme } from '@/theme/theme';

const navTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: theme.colors.background,
    primary: theme.colors.primary,
    card: theme.colors.surface,
    text: theme.colors.text,
    border: theme.colors.border,
    notification: theme.colors.accent,
  },
};

export default function App() {
  return (
    <AuthProvider>
      <MatchesProvider>
        <NavigationContainer theme={navTheme}>
          <StatusBar style='light' />
          <RootNavigator />
        </NavigationContainer>
      </MatchesProvider>
    </AuthProvider>
  );
}

