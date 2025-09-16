import React, { createContext, useContext, useMemo, useState } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  skillLevel?: 'Beginner' | 'Intermediate' | 'Advanced';
};

type AuthContextValue = {
  user: User | null;
  isAuthenticated: boolean;
  hasOnboarded: boolean;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  loginWithProvider: (provider: 'google' | 'apple') => Promise<void>;
  signupWithEmail: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>;
  logout: () => void;
  completeOnboarding: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [hasOnboarded, setHasOnboarded] = useState(false);

  const loginWithEmail = async (email: string, _password: string) => {
    await new Promise(r => setTimeout(r, 400));
    setUser({
      id: '1',
      name: 'Alex Morgan',
      email,
      skillLevel: 'Intermediate',
    });
  };

  const loginWithProvider = async (_provider: 'google' | 'apple') => {
    await new Promise(r => setTimeout(r, 400));
    setUser({
      id: '1',
      name: 'Alex Morgan',
      email: 'alex@example.com',
      skillLevel: 'Intermediate',
    });
  };

  const signupWithEmail = async (
    name: string,
    email: string,
    _password: string
  ) => {
    await new Promise(r => setTimeout(r, 400));
    setUser({ id: '1', name, email, skillLevel: 'Beginner' });
  };

  const logout = () => setUser(null);
  const completeOnboarding = () => setHasOnboarded(true);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: !!user,
      hasOnboarded,
      loginWithEmail,
      loginWithProvider,
      signupWithEmail,
      logout,
      completeOnboarding,
    }),
    [user, hasOnboarded]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

