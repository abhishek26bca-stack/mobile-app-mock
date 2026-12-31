import { Alert, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../src/components/ui/AppButton';
import { AppCard } from '../../src/components/ui/AppCard';
import { AppScreen } from '../../src/components/ui/AppScreen';
import { useRainwater } from '../../src/state/RainwaterContext';

export default function HistoryScreen() {
  const { history, clearHistory } = useRainwater();

  function confirmClear() {
    Alert.alert('Clear history?', 'This removes saved calculations from this device.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: () => {
          void clearHistory().catch((error: unknown) => {
            console.error('Could not clear history', error);
            Alert.alert('Could not clear history');
          });
        },
      },
    ]);
  }

  return (
    <AppScreen>
      <View style={styles.heading}>
        <Text style={styles.title}>History</Text>
        {history.length > 0 ? <AppButton label="Clear" tone="secondary" onPress={confirmClear} /> : null}
      </View>
      {history.length === 0 ? (
        <AppCard>
          <Text style={styles.emptyTitle}>No saved calculations</Text>
          <Text style={styles.description}>Saved plans will appear here on this device.</Text>
        </AppCard>
      ) : (
        history.map((item) => (
          <AppCard key={item.id} style={styles.card}>
            <Text style={styles.amount}>
              {item.litres.toLocaleString(undefined, { maximumFractionDigits: 0 })} L
            </Text>
            <Text style={styles.detail}>
              {item.roofArea} m² · {item.rainfall} mm · {item.runoffCoefficient} runoff
            </Text>
            <Text style={styles.date}>{new Date(item.createdAt).toLocaleString()}</Text>
          </AppCard>
        ))
      )}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  heading: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    color: '#173537',
    fontSize: 28,
    fontWeight: '800',
  },
  description: {
    color: '#5E7374',
    fontSize: 15,
    lineHeight: 22,
  },
  emptyTitle: {
    color: '#173537',
    fontSize: 18,
    fontWeight: '800',
  },
  card: {
    gap: 5,
  },
  amount: {
    color: '#177B86',
    fontSize: 24,
    fontWeight: '900',
  },
  detail: {
    color: '#385657',
    fontSize: 14,
  },
  date: {
    color: '#788A8B',
    fontSize: 12,
  },
});
