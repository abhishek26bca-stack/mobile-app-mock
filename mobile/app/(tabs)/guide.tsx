import { StyleSheet, Text } from 'react-native';
import { AppCard } from '../../src/components/ui/AppCard';
import { AppScreen } from '../../src/components/ui/AppScreen';

export default function GuideScreen() {
  return (
    <AppScreen>
      <Text style={styles.title}>Water guide</Text>
      <AppCard>
        <Text style={styles.cardTitle}>1. Measure the catchment</Text>
        <Text style={styles.text}>Use the horizontal roof area in square metres.</Text>
      </AppCard>
      <AppCard>
        <Text style={styles.cardTitle}>2. Enter rainfall</Text>
        <Text style={styles.text}>Use millimetres for the rainfall event you want to estimate.</Text>
      </AppCard>
      <AppCard>
        <Text style={styles.cardTitle}>3. Choose runoff</Text>
        <Text style={styles.text}>Metal and tiled roofs often use a coefficient from 0.75 to 0.95.</Text>
      </AppCard>
      <AppCard style={styles.note}>
        <Text style={styles.cardTitle}>Planning estimate only</Text>
        <Text style={styles.text}>
          Real collection depends on losses, first-flush diversion, roof condition, storage, and system design.
        </Text>
      </AppCard>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: '#173537',
    fontSize: 28,
    fontWeight: '800',
  },
  cardTitle: {
    color: '#173537',
    fontSize: 17,
    fontWeight: '800',
  },
  text: {
    color: '#5E7374',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 6,
  },
  note: {
    backgroundColor: '#FFF3D8',
  },
});
