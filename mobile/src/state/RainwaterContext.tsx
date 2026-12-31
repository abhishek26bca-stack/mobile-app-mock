import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Calculation = {
  id: string;
  roofArea: number;
  rainfall: number;
  runoffCoefficient: number;
  systemLossFraction: number;
  litres: number;
  createdAt: string;
};

type RainwaterContextValue = {
  history: Calculation[];
  saveCalculation: (calculation: Omit<Calculation, 'id' | 'createdAt'>) => Promise<void>;
  clearHistory: () => Promise<void>;
};

const STORAGE_KEY = 'rainwater-calculations';
const RainwaterContext = createContext<RainwaterContextValue | null>(null);

export function RainwaterProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<Calculation[]>([]);

  useEffect(() => {
    void AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => setHistory(saved ? (JSON.parse(saved) as Calculation[]) : []))
      .catch((error: unknown) => console.error('Could not load calculation history', error));
  }, []);

  const value = useMemo<RainwaterContextValue>(
    () => ({
      history,
      saveCalculation: async (calculation) => {
        const record: Calculation = {
          ...calculation,
          id: `${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        const next = [record, ...history];
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setHistory(next);
      },
      clearHistory: async () => {
        await AsyncStorage.removeItem(STORAGE_KEY);
        setHistory([]);
      },
    }),
    [history],
  );

  return <RainwaterContext.Provider value={value}>{children}</RainwaterContext.Provider>;
}

export function useRainwater() {
  const value = useContext(RainwaterContext);
  if (!value) {
    throw new Error('useRainwater must be used inside RainwaterProvider');
  }
  return value;
}
