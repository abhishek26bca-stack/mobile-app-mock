import { useLocalSearchParams, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../src/components/ui/AppButton';
import { AppCard } from '../../src/components/ui/AppCard';
import { AppScreen } from '../../src/components/ui/AppScreen';
import { plants } from '../../src/data/plants';
import { useTheme } from '../../src/theme/ThemeContext';

const SAVED_KEY = 'native-plants-saved';

export default function PlantDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const [saved, setSaved] = useState(false);
  const plant = useMemo(() => plants.find((item) => item.id === id), [id]);

  useEffect(() => {
    void AsyncStorage.getItem(SAVED_KEY)
      .then((value) => setSaved((value ? (JSON.parse(value) as string[]) : []).includes(id ?? '')))
      .catch(() => setSaved(false));
  }, [id]);

  async function toggleFavourite() {
    try {
      const value = await AsyncStorage.getItem(SAVED_KEY);
      const ids = value ? (JSON.parse(value) as string[]) : [];
      const next = saved ? ids.filter((item) => item !== id) : [...new Set([...ids, id])];
      await AsyncStorage.setItem(SAVED_KEY, JSON.stringify(next));
      setSaved(!saved);
    } catch {
      Alert.alert('Unable to update favourites');
    }
  }

  if (!plant) {
    return (
      <AppScreen>
        <Text style={[styles.title, { color: colors.text }]}>Plant not found</Text>
        <AppButton label="Back to explore" onPress={() => router.push('/explore')} />
      </AppScreen>
    );
  }

  return (
    <AppScreen>
      <View style={[styles.hero, { backgroundColor: colors.accent }]}>
        <Text style={styles.icon}>{plant.icon}</Text>
        <Text style={[styles.title, { color: colors.text }]}>{plant.commonName}</Text>
        <Text style={[styles.scientific, { color: colors.textMuted }]}>{plant.scientificName}</Text>
      </View>
      <AppButton label={saved ? 'Remove favourite' : 'Add favourite'} onPress={toggleFavourite} />
      <AppButton label="Write a note" tone="secondary" onPress={() => router.push('/notes')} />
      <AppCard>
        <Text style={[styles.heading, { color: colors.text }]}>About</Text>
        <Text style={[styles.body, { color: colors.textMuted }]}>{plant.description}</Text>
      </AppCard>
      {[
        ['Sunlight', plant.sunlight],
        ['Soil', plant.soil],
        ['Water', plant.water],
        ['Growing environment', plant.environment],
        ['Bloom', plant.bloom],
        ['Region', plant.region],
      ].map(([label, value]) => (
        <AppCard key={label}>
          <Text style={[styles.label, { color: colors.primaryStrong }]}>{label}</Text>
          <Text style={[styles.body, { color: colors.text }]}>{value}</Text>
        </AppCard>
      ))}
      <AppCard style={{ backgroundColor: colors.warning }}>
        <Text style={[styles.heading, { color: colors.text }]}>Extra fact</Text>
        <Text style={[styles.body, { color: colors.textMuted }]}>{plant.extraFact}</Text>
      </AppCard>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', borderRadius: 24, padding: 28 },
  icon: { fontSize: 54 },
  title: { fontSize: 28, fontWeight: '900', marginTop: 12, textAlign: 'center' },
  scientific: { fontSize: 15, fontStyle: 'italic', marginTop: 4 },
  heading: { fontSize: 18, fontWeight: '800' },
  label: { fontSize: 13, fontWeight: '800', textTransform: 'uppercase' },
  body: { fontSize: 15, lineHeight: 22, marginTop: 6 },
});
