import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../src/components/ui/AppButton';
import { AppCard } from '../../src/components/ui/AppCard';
import { AppScreen } from '../../src/components/ui/AppScreen';
import { useRainwater } from '../../src/state/RainwaterContext';

export default function HomeScreen() {
  const router = useRouter();
  const { history } = useRainwater();

  return (
    <AppScreen>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>READY TO PLAN?</Text>
        <Text style={styles.title}>Estimate your rainwater potential</Text>
        <Text style={styles.description}>
          Use roof area and rainfall to estimate how much water a storm could collect.
        </Text>
        <AppButton label="Start calculation" tone="secondary" onPress={() => router.push('/calculator')} />
      </View>
      <View style={styles.stats}>
        <AppCard style={styles.stat}>
          <Text style={styles.statValue}>{history.length}</Text>
          <Text style={styles.statLabel}>Saved plans</Text>
        </AppCard>
        <AppCard style={styles.stat}>
          <Text style={styles.statValue}>Offline</Text>
          <Text style={styles.statLabel}>Local storage</Text>
        </AppCard>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: '#177B86',
    borderRadius: 24,
    padding: 22,
  },
  eyebrow: {
    color: '#CDEBED',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 8,
  },
  description: {
    color: '#E7FAFA',
    fontSize: 16,
    lineHeight: 23,
    marginBottom: 20,
    marginTop: 10,
  },
  stats: {
    flexDirection: 'row',
    gap: 12,
  },
  stat: {
    flex: 1,
  },
  statValue: {
    color: '#177B86',
    fontSize: 22,
    fontWeight: '800',
  },
  statLabel: {
    color: '#5E7374',
    fontSize: 13,
    marginTop: 4,
  },
});
