import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { AppCard } from '../../src/components/ui/AppCard';
import { AppHeader } from '../../src/components/ui/AppHeader';
import { AppScreen } from '../../src/components/ui/AppScreen';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { plants } from '../../src/data/plants';
import { useTheme } from '../../src/theme/ThemeContext';

const SAVED_KEY = 'native-plants-saved';

export default function SavedScreen() {
  const { colors } = useTheme();
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    void AsyncStorage.getItem(SAVED_KEY)
      .then((value) => setSaved(value ? (JSON.parse(value) as string[]) : []))
      .catch(() => setSaved([]));
  }, []);

  const savedPlants = plants.filter((plant) => saved.includes(plant.id));

  return (
    <AppScreen>
      <AppHeader title="Saved plants" subtitle="Your quick native plant collection" />
      {savedPlants.length === 0 ? (
        <EmptyState title="Nothing saved yet" message="Save plants from Explore to build a useful field list." />
      ) : (
        savedPlants.map((plant) => (
          <AppCard key={plant.id}>
            <Text style={[styles.name, { color: colors.text }]}>{plant.commonName}</Text>
            <Text style={[styles.scientific, { color: colors.textMuted }]}>{plant.scientificName}</Text>
            <Text style={[styles.detail, { color: colors.textMuted }]}>{plant.habitat}</Text>
          </AppCard>
        ))
      )}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  name: { fontSize: 18, fontWeight: '800' },
  scientific: { fontSize: 13, fontStyle: 'italic', marginTop: 2 },
  detail: { fontSize: 14, marginTop: 10 },
});
