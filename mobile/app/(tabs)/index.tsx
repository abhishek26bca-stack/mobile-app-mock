import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../src/components/ui/AppButton';
import { AppCard } from '../../src/components/ui/AppCard';
import { AppHeader } from '../../src/components/ui/AppHeader';
import { AppScreen } from '../../src/components/ui/AppScreen';
import { plants } from '../../src/data/plants';
import { useTheme } from '../../src/theme/ThemeContext';

const SAVED_KEY = 'native-plants-saved';

export default function HomeScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    void AsyncStorage.getItem(SAVED_KEY)
      .then((value) => setSavedCount(value ? (JSON.parse(value) as string[]).length : 0))
      .catch(() => setSavedCount(0));
  }, []);

  return (
    <AppScreen>
      <AppHeader title="Native Plant Finder" subtitle="A botanical field companion" />
      <View style={[styles.hero, { backgroundColor: colors.primary }]}>
        <Text style={styles.heroEyebrow}>GROW WITH CONFIDENCE</Text>
        <Text style={styles.heroTitle}>Find plants that belong in your space.</Text>
        <Text style={styles.heroText}>Explore native choices, save favourites, and keep field observations.</Text>
        <AppButton label="Quick search" tone="secondary" onPress={() => router.push('/explore')} />
      </View>

      <View style={styles.sectionHeading}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Sunlight shortcuts</Text>
      </View>
      <View style={styles.shortcuts}>
        {['Full sun', 'Partial shade', 'Full shade'].map((sunlight) => (
          <AppButton
            key={sunlight}
            label={sunlight}
            tone="secondary"
            onPress={() => router.push({ pathname: '/explore', params: { sunlight } })}
          />
        ))}
      </View>

      <View style={styles.sectionHeading}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Featured plants</Text>
        <Text style={{ color: colors.primaryStrong }} onPress={() => router.push('/explore')}>View all</Text>
      </View>
      {plants.slice(0, 3).map((plant) => (
        <AppCard key={plant.id}>
          <Text style={[styles.plantName, { color: colors.text }]}>{plant.commonName}</Text>
          <Text style={[styles.scientific, { color: colors.textMuted }]}>{plant.scientificName}</Text>
          <Text style={[styles.description, { color: colors.textMuted }]}>{plant.description}</Text>
          <AppButton label="View plant" onPress={() => router.push(`/plant/${plant.id}`)} />
        </AppCard>
      ))}

      <View style={styles.sectionHeading}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Your collection</Text>
      </View>
      <AppCard>
        <Text style={[styles.collectionCount, { color: colors.primaryStrong }]}>{savedCount}</Text>
        <Text style={[styles.description, { color: colors.textMuted }]}>Favourite plants saved on this device</Text>
        <AppButton label="Open favourites" tone="secondary" onPress={() => router.push('/saved')} />
      </AppCard>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: 24, padding: 24 },
  heroEyebrow: { color: '#DDEBDD', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  heroTitle: { color: '#FFFFFF', fontSize: 28, fontWeight: '900', marginTop: 8 },
  heroText: { color: '#E7F3EA', fontSize: 15, lineHeight: 22, marginBottom: 18, marginTop: 8 },
  sectionHeading: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  sectionTitle: { fontSize: 20, fontWeight: '800' },
  shortcuts: { gap: 8 },
  plantName: { fontSize: 18, fontWeight: '800' },
  scientific: { fontSize: 13, fontStyle: 'italic', marginTop: 2 },
  description: { fontSize: 14, lineHeight: 21, marginBottom: 14, marginTop: 8 },
  collectionCount: { fontSize: 34, fontWeight: '900' },
});
