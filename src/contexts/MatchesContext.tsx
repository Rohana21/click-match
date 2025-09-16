import React, { createContext, useContext, useMemo, useState } from 'react';

export type Match = {
  id: string;
  title: string;
  time: string; // ISO
  locationName: string;
  latitude: number;
  longitude: number;
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  maxPlayers: number;
  reservedPlayers: number;
  price?: number;
  notes?: string;
};

export type MatchFilter = {
  date?: string; // ISO date
  skillLevel?: Match['skillLevel'] | 'All';
  query?: string;
};

type MatchesContextValue = {
  matches: Match[];
  myMatches: string[];
  reserveSpot: (matchId: string) => void;
  cancelReservation: (matchId: string) => void;
  filtered: (filter: MatchFilter) => Match[];
  addMatch: (match: Match) => void;
};

const MatchesContext = createContext<MatchesContextValue | undefined>(
  undefined
);

const initialMatches: Match[] = [
  {
    id: 'm1',
    title: '5v5 at Greenfield Park',
    time: new Date(Date.now() + 3600_000).toISOString(),
    locationName: 'Greenfield Park',
    latitude: 37.7749,
    longitude: -122.4194,
    skillLevel: 'Intermediate',
    maxPlayers: 10,
    reservedPlayers: 6,
    price: 5,
  },
  {
    id: 'm2',
    title: 'Beginner Kickabout',
    time: new Date(Date.now() + 24 * 3600_000).toISOString(),
    locationName: 'Riverside Pitch',
    latitude: 37.7849,
    longitude: -122.4094,
    skillLevel: 'Beginner',
    maxPlayers: 12,
    reservedPlayers: 4,
  },
  {
    id: 'm3',
    title: 'Advanced Training Scrimmage',
    time: new Date(Date.now() + 2 * 24 * 3600_000).toISOString(),
    locationName: 'City Stadium',
    latitude: 37.7649,
    longitude: -122.4294,
    skillLevel: 'Advanced',
    maxPlayers: 14,
    reservedPlayers: 12,
  },
];

export const MatchesProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [matches, setMatches] = useState<Match[]>(initialMatches);
  const [myMatches, setMyMatches] = useState<string[]>([]);

  const reserveSpot = (matchId: string) => {
    setMatches(prev =>
      prev.map(m =>
        m.id === matchId
          ? {
              ...m,
              reservedPlayers: Math.min(m.reservedPlayers + 1, m.maxPlayers),
            }
          : m
      )
    );
    setMyMatches(prev => (prev.includes(matchId) ? prev : [...prev, matchId]));
  };

  const cancelReservation = (matchId: string) => {
    setMatches(prev =>
      prev.map(m =>
        m.id === matchId
          ? { ...m, reservedPlayers: Math.max(m.reservedPlayers - 1, 0) }
          : m
      )
    );
    setMyMatches(prev => prev.filter(id => id !== matchId));
  };

  const filtered = (filter: MatchFilter) => {
    return matches.filter(m => {
      const dateOk = filter.date
        ? m.time.slice(0, 10) === filter.date.slice(0, 10)
        : true;
      const skillOk =
        filter.skillLevel && filter.skillLevel !== 'All'
          ? m.skillLevel === filter.skillLevel
          : true;
      const queryOk = filter.query
        ? m.title.toLowerCase().includes(filter.query.toLowerCase()) ||
          m.locationName.toLowerCase().includes(filter.query.toLowerCase())
        : true;
      return dateOk && skillOk && queryOk;
    });
  };

  const addMatch = (match: Match) => setMatches(prev => [match, ...prev]);

  const value = useMemo<MatchesContextValue>(
    () => ({
      matches,
      myMatches,
      reserveSpot,
      cancelReservation,
      filtered,
      addMatch,
    }),
    [matches, myMatches]
  );

  return (
    <MatchesContext.Provider value={value}>{children}</MatchesContext.Provider>
  );
};

export const useMatches = () => {
  const ctx = useContext(MatchesContext);
  if (!ctx) throw new Error('useMatches must be used within MatchesProvider');
  return ctx;
};

