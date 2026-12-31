import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { AppHeader } from '../../src/components/ui/AppHeader';
import { AppCard } from '../../src/components/ui/AppCard';
import { AppField } from '../../src/components/ui/AppField';
import { AppScreen } from '../../src/components/ui/AppScreen';
import { LoadingIndicator } from '../../src/components/ui/LoadingIndicator';
import { plants } from '../../src/data/plants';
import { useTheme } from '../../src/theme/ThemeContext';

const SAVED_KEY = 'native-plants-saved';

export default function ExploreScreen() {
  const { colors } = useTheme();
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void AsyncStorage.getItem(SAVED_KEY)
      .then((value) => setSaved(value ? (JSON.parse(value) as string[]) : []))
      .catch(() => setSaved([]))
      .finally(() => setLoading(false));
  }, []);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return plants.filter((plant) =>
      [plant.commonName, plant.scientificName, plant.region, plant.habitat]
        .some((value) => value.toLowerCase().includes(normalized)),
    );
  }, [query]);

  async function toggleSaved(id: string) {
    const next = saved.includes(id) ? saved.filter((value) => value !== id) : [...saved, id];
    try {
      await AsyncStorage.setItem(SAVED_KEY, JSON.stringify(next));
      setSaved(next);
    } catch {
      Alert.alert('Unable to save', 'Try again when local storage is available.');
    }
  }

  return (
    <AppScreen>
      <AppHeader title="Native Plant Finder" subtitle="Discover plants suited to your region" />
      <AppField
        label="Search native plants"
        value={query}
        onChangeText={setQuery}
        placeholder="Try coneflower or prairie"
        returnKeyType="search"
      />
      {loading ? (
        <LoadingIndicator />
      ) : results.length === 0 ? (
        <EmptyState title="No plants found" message="Try a common name, scientific name, region, or habitat." />
      ) : (
        results.map((plant) => (
          <AppCard key={plant.id}>
            <View style={styles.plantTop}>
              <View style={[styles.plantIcon, { backgroundColor: colors.accent }]}>
                <Text style={styles.plantEmoji}>{plant.icon}</Text>
              </View>
              <View style={styles.plantCopy}>
                <Text style={[styles.plantName, { color: colors.text }]}>{plant.commonName}</Text>
                <Text style={[styles.scientific, { color: colors.textMuted }]}>{plant.scientificName}</Text>
              </View>
              <Pressable
                accessibilityLabel={`${saved.includes(plant.id) ? 'Remove' : 'Save'} ${plant.commonName}`}
                accessibilityRole="button"
                onPress={() => void toggleSaved(plant.id)}
                style={[styles.saveButton, { backgroundColor: colors.surfaceMuted }]}
              >
                <Text style={{ color: colors.primaryStrong }}>{saved.includes(plant.id) ? 'Saved' : 'Save'}</Text>
              </Pressable>
            </View>
            <Text style={[styles.description, { color: colors.textMuted }]}>{plant.description}</Text>
            <View style={styles.tags}>
              <Text style={[styles.tag, { backgroundColor: colors.surfaceMuted, color: colors.primaryStrong }]}>
                {plant.bloom}
              </Text>
              <Text style={[styles.tag, { backgroundColor: colors.surfaceMuted, color: colors.primaryStrong }]}>
                {plant.habitat}
              </Text>
            </View>
          </AppCard>
        ))
      )}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  plantTop: { alignItems: 'center', flexDirection: 'row' },
  plantIcon: { alignItems: 'center', borderRadius: 18, height: 54, justifyContent: 'center', marginRight: 12, width: 54 },
  plantEmoji: { fontSize: 26 },
  plantCopy: { flex: 1 },
  plantName: { fontSize: 18, fontWeight: '800' },
  scientific: { fontSize: 13, fontStyle: 'italic', marginTop: 2 },
  saveButton: { borderRadius: 999, paddingHorizontal: 12, paddingVertical: 9 },
  description: { fontSize: 14, lineHeight: 21, marginTop: 14 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  tag: { borderRadius: 999, fontSize: 12, paddingHorizontal: 11, paddingVertical: 7 },
});
