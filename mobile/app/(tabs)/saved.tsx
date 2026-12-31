import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, StyleSheet, Text } from 'react-native';
import { AppButton } from '../../src/components/ui/AppButton';
import { AppCard } from '../../src/components/ui/AppCard';
import { AppHeader } from '../../src/components/ui/AppHeader';
import { AppScreen } from '../../src/components/ui/AppScreen';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { plants } from '../../src/data/plants';
import { useTheme } from '../../src/theme/ThemeContext';

const SAVED_KEY = 'native-plants-saved';

export default function FavouritesScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [saved, setSaved] = useState<string[]>([]);

  useFocusEffect(
    useCallback(() => {
      void AsyncStorage.getItem(SAVED_KEY)
        .then((value) => setSaved(value ? (JSON.parse(value) as string[]) : []))
        .catch(() => setSaved([]));
    }, []),
  );

  async function remove(id: string) {
    const next = saved.filter((item) => item !== id);
    try {
      await AsyncStorage.setItem(SAVED_KEY, JSON.stringify(next));
      setSaved(next);
    } catch {
      Alert.alert('Unable to update favourites');
    }
  }

  const savedPlants = plants.filter((plant) => saved.includes(plant.id));

  return (
    <AppScreen>
      <AppHeader title="Favourites" subtitle={`${savedPlants.length} saved plant${savedPlants.length === 1 ? '' : 's'}`} />
      {savedPlants.length === 0 ? (
        <EmptyState title="No favourites yet" message="Save plants from Explore to build a useful field list." />
      ) : (
        savedPlants.map((plant) => (
          <AppCard key={plant.id}>
            <Text style={[styles.name, { color: colors.text }]}>{plant.commonName}</Text>
            <Text style={[styles.scientific, { color: colors.textMuted }]}>{plant.scientificName}</Text>
            <Text style={[styles.detail, { color: colors.textMuted }]}>{plant.habitat}</Text>
            <AppButton label="Open plant" onPress={() => router.push(`/plant/${plant.id}`)} />
            <AppButton label="Remove" tone="secondary" onPress={() => void remove(plant.id)} />
          </AppCard>
        ))
      )}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  name: { fontSize: 18, fontWeight: '800' },
  scientific: { fontSize: 13, fontStyle: 'italic', marginTop: 2 },
  detail: { fontSize: 14, marginBottom: 14, marginTop: 10 },
});
