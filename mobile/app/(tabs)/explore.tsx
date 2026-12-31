import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../src/components/ui/AppButton';
import { AppCard } from '../../src/components/ui/AppCard';
import { AppField } from '../../src/components/ui/AppField';
import { AppHeader } from '../../src/components/ui/AppHeader';
import { AppScreen } from '../../src/components/ui/AppScreen';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { plants, type Plant } from '../../src/data/plants';
import { useTheme } from '../../src/theme/ThemeContext';

const SAVED_KEY = 'native-plants-saved';
const sunlightOptions = ['Full sun', 'Partial shade', 'Full shade'];
const soilOptions = ['Loamy', 'Sandy', 'Clay', 'Rocky', 'Moist'];
const waterOptions = ['Low', 'Moderate', 'High'];
const environmentOptions = ['Garden', 'Prairie', 'Woodland', 'Wetland', 'Container', 'Rocky'];

export default function ExploreScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ sunlight?: string }>();
  const { colors } = useTheme();
  const [query, setQuery] = useState('');
  const [sunlight, setSunlight] = useState<string[]>(params.sunlight ? [params.sunlight] : []);
  const [soils, setSoils] = useState<string[]>([]);
  const [water, setWater] = useState<string[]>([]);
  const [environment, setEnvironment] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    void AsyncStorage.getItem(SAVED_KEY)
      .then((value) => setSaved(value ? (JSON.parse(value) as string[]) : []))
      .catch(() => setSaved([]));
  }, []);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return plants.filter((plant) => {
      const matchesSearch =
        !term || plant.commonName.toLowerCase().includes(term) || plant.scientificName.toLowerCase().includes(term);
      const matchesSunlight = !sunlight.length || sunlight.includes(plant.sunlight);
      const matchesSoil = !soils.length || soils.includes(plant.soil);
      const matchesWater = !water.length || water.includes(plant.water);
      const matchesEnvironment = !environment.length || environment.includes(plant.environment);
      return matchesSearch && matchesSunlight && matchesSoil && matchesWater && matchesEnvironment;
    });
  }, [query, sunlight, soils, water, environment]);

  function toggle(values: string[], value: string, setValues: (values: string[]) => void) {
    setValues(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);
  }

  function clearAll() {
    setQuery('');
    setSunlight([]);
    setSoils([]);
    setWater([]);
    setEnvironment([]);
  }

  async function toggleSaved(plant: Plant) {
    const next = saved.includes(plant.id)
      ? saved.filter((id) => id !== plant.id)
      : [...new Set([...saved, plant.id])];
    try {
      await AsyncStorage.setItem(SAVED_KEY, JSON.stringify(next));
      setSaved(next);
    } catch {
      Alert.alert('Unable to save', 'Try again when local storage is available.');
    }
  }

  return (
    <AppScreen>
      <AppHeader title="Explore plants" subtitle={`${results.length} of ${plants.length} plants`} />
      <View style={styles.searchRow}>
        <View style={{ flex: 1 }}>
          <AppField
            label="Search common or scientific name"
            value={query}
            onChangeText={setQuery}
            placeholder="Try coneflower or Echinacea"
            autoCapitalize="none"
          />
        </View>
        {query ? (
          <Pressable accessibilityRole="button" onPress={() => setQuery('')} style={styles.clearSearch}>
            <Text style={{ color: colors.primaryStrong }}>Clear</Text>
          </Pressable>
        ) : null}
      </View>

      <FilterGroup label="Sunlight" options={sunlightOptions} values={sunlight} onToggle={(value) => toggle(sunlight, value, setSunlight)} />
      <FilterGroup label="Soil" options={soilOptions} values={soils} onToggle={(value) => toggle(soils, value, setSoils)} />
      <FilterGroup label="Water" options={waterOptions} values={water} onToggle={(value) => toggle(water, value, setWater)} />
      <FilterGroup label="Environment" options={environmentOptions} values={environment} onToggle={(value) => toggle(environment, value, setEnvironment)} />
      <View style={styles.filterActions}>
        <AppButton label="Clear all" tone="secondary" onPress={clearAll} />
      </View>

      {results.length === 0 ? (
        <EmptyState title="No plants match" message="Remove filters or try a different plant name." />
      ) : (
        results.map((plant) => (
          <AppCard key={plant.id}>
            <View style={styles.cardTop}>
              <Image source={{ uri: plant.imageUrl }} style={styles.image} />
              <View style={styles.cardCopy}>
                <Text style={[styles.name, { color: colors.text }]}>{plant.commonName}</Text>
                <Text style={[styles.scientific, { color: colors.textMuted }]}>{plant.scientificName}</Text>
                <Text style={[styles.details, { color: colors.textMuted }]}>
                  {plant.sunlight} · {plant.soil} · {plant.water} water
                </Text>
              </View>
            </View>
            <View style={styles.cardActions}>
              <AppButton label="View details" onPress={() => router.push(`/plant/${plant.id}`)} />
              <AppButton
                label={saved.includes(plant.id) ? 'Favourited' : 'Favourite'}
                tone="secondary"
                onPress={() => void toggleSaved(plant)}
              />
            </View>
          </AppCard>
        ))
      )}
    </AppScreen>
  );
}

function FilterGroup({
  label,
  options,
  values,
  onToggle,
}: {
  label: string;
  options: string[];
  values: string[];
  onToggle: (value: string) => void;
}) {
  const { colors } = useTheme();
  return (
    <View>
      <Text style={[styles.filterLabel, { color: colors.text }]}>{label}</Text>
      <View style={styles.filterRow}>
        {options.map((option) => {
          const active = values.includes(option);
          return (
            <Pressable
              key={option}
              accessibilityRole="button"
              onPress={() => onToggle(option)}
              style={[styles.filterChip, { backgroundColor: active ? colors.primary : colors.surfaceMuted }]}
            >
              <Text style={{ color: active ? colors.onPrimary : colors.primaryStrong }}>{option}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  searchRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  clearSearch: { paddingBottom: 14, paddingHorizontal: 8 },
  filterLabel: { fontSize: 14, fontWeight: '800', marginBottom: 7 },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  filterChip: { borderRadius: 999, paddingHorizontal: 12, paddingVertical: 9 },
  filterActions: { marginTop: 4 },
  cardTop: { flexDirection: 'row', gap: 12 },
  image: { borderRadius: 14, height: 92, width: 92 },
  cardCopy: { flex: 1 },
  name: { fontSize: 18, fontWeight: '800' },
  scientific: { fontSize: 13, fontStyle: 'italic', marginTop: 2 },
  details: { fontSize: 13, lineHeight: 19, marginTop: 8 },
  cardActions: { gap: 8, marginTop: 14 },
});
