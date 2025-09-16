# Click Match (React Native / Expo)

A mobile app for soccer lovers to discover and reserve spots in nearby friendly soccer games. Built with Expo + React Navigation. Uses Context API and mock data.

## Quickstart

1. Install Node 18+ and Expo CLI (npm i -g expo-cli)
2. Install deps
   - npm install
3. Run the app
   - npm run start
   - Then press i (iOS), a (Android), or scan the QR with Expo Go.

## Features

- Onboarding, Login/Signup (email, Google/Apple mocked)
- Home: list of matches with filters (location/query, date, skill)
- Details: time, location, players, price, reserve button
- Confirmation screen after reservation
- Profile: user info, upcoming/past matches
- Bottom tabs: Home, My Matches, Create Match, Profile
- Soccer-themed palette: green, white, dark gray

## Tech

- React Native (Expo), React Navigation (stack + tabs)
- Context API for auth and matches state
- TypeScript, modular structure ready for backend integration

## Structure

src/
App.tsx
navigation/RootNavigator.tsx
contexts/{AuthContext,MatchesContext}.tsx
components/{FilterBar,MatchCard}.tsx
screens/
OnboardingScreen.tsx
HomeScreen.tsx
MatchDetailsScreen.tsx
ReservationConfirmationScreen.tsx
ProfileScreen.tsx
MyMatchesScreen.tsx
CreateMatchScreen.tsx
theme/theme.ts

## Notes

- Auth provider functions simulate login/signup; replace with real backend later.
- Matches context includes mock data and reservation logic.

