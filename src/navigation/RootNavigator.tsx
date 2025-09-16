import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import OnboardingScreen from '@/screens/OnboardingScreen';
import LoginScreen from '@/screens/auth/LoginScreen';
import SignupScreen from '@/screens/auth/SignupScreen';
import HomeScreen from '@/screens/HomeScreen';
import MatchDetailsScreen from '@/screens/MatchDetailsScreen';
import ReservationConfirmationScreen from '@/screens/ReservationConfirmationScreen';
import ProfileScreen from '@/screens/ProfileScreen';
import MyMatchesScreen from '@/screens/MyMatchesScreen';
import CreateMatchScreen from '@/screens/CreateMatchScreen';
import { useAuth } from '@/contexts/AuthContext';
import { theme } from '@/theme/theme';

export type RootStackParamList = {
  Onboarding: undefined;
  Auth: undefined;
  Main: undefined;
  MatchDetails: { matchId: string };
  ReservationConfirmation: { matchId: string };
};

export type MainTabParamList = {
  Home: undefined;
  MyMatches: undefined;
  CreateMatch: undefined;
  Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const AuthStackNavigator = createNativeStackNavigator();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.mutedText,
        tabBarIcon: ({ color, size }) => {
          const name =
            route.name === 'Home'
              ? 'football'
              : route.name === 'MyMatches'
              ? 'calendar'
              : route.name === 'CreateMatch'
              ? 'add-circle'
              : 'person';
          return (
            <Ionicons
              name={name as any}
              size={size}
              color={color}
            />
          );
        },
      })}>
      <Tab.Screen
        name='Home'
        component={HomeScreen}
      />
      <Tab.Screen
        name='MyMatches'
        component={MyMatchesScreen}
        options={{ title: 'המשחקים שלי' }}
      />
      <Tab.Screen
        name='CreateMatch'
        component={CreateMatchScreen}
        options={{ title: 'צור' }}
      />
      <Tab.Screen
        name='Profile'
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  const { isAuthenticated, hasOnboarded } = useAuth();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.text,
        contentStyle: { backgroundColor: theme.colors.background },
      }}>
      {!hasOnboarded ? (
        <Stack.Screen
          name='Onboarding'
          component={OnboardingScreen}
          options={{ headerShown: false }}
        />
      ) : !isAuthenticated ? (
        <Stack.Screen
          name='Auth'
          options={{ headerShown: false }}>
          {() => (
            <AuthStackNavigator.Navigator
              screenOptions={{ headerShown: false }}>
              <AuthStackNavigator.Screen
                name='Login'
                component={LoginScreen}
              />
              <AuthStackNavigator.Screen
                name='Signup'
                component={SignupScreen}
              />
            </AuthStackNavigator.Navigator>
          )}
        </Stack.Screen>
      ) : (
        <>
          <Stack.Screen
            name='Main'
            component={MainTabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name='MatchDetails'
            component={MatchDetailsScreen}
            options={{ title: 'פרטי משחק' }}
          />
          <Stack.Screen
            name='ReservationConfirmation'
            component={ReservationConfirmationScreen}
            options={{ title: 'הוזמן' }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}
