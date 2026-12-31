import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../../src/components/ui/AppButton';
import { AppField } from '../../src/components/ui/AppField';
import { AppScreen } from '../../src/components/ui/AppScreen';
import { calculateRainwater } from '../../src/domain/calculation';
import { useRainwater } from '../../src/state/RainwaterContext';

export default function CalculatorScreen() {
  const router = useRouter();
  const { saveCalculation } = useRainwater();
  const [roofArea, setRoofArea] = useState('');
  const [rainfall, setRainfall] = useState('');
  const [runoffCoefficient, setRunoffCoefficient] = useState('0.85');
  const [systemLossFraction, setSystemLossFraction] = useState('0');

  const litres = useMemo(() => {
    const input = {
      roofArea: Number(roofArea),
      rainfall: Number(rainfall),
      runoffCoefficient: Number(runoffCoefficient),
      systemLossFraction: Number(systemLossFraction),
    };
    return calculateRainwater(input);
  }, [roofArea, rainfall, runoffCoefficient, systemLossFraction]);

  async function save() {
    if (litres === null) {
      Alert.alert('Check your values', 'Enter valid positive values before saving.');
      return;
    }

    try {
      await saveCalculation({
        roofArea: Number(roofArea),
        rainfall: Number(rainfall),
        runoffCoefficient: Number(runoffCoefficient),
        systemLossFraction: Number(systemLossFraction),
        litres,
      });
      router.push('/history');
    } catch (error) {
      console.error('Could not save calculation', error);
      Alert.alert('Could not save', 'The calculation could not be stored on this device.');
    }
  }

  return (
    <AppScreen>
      <Text style={styles.title}>Calculator</Text>
      <Text style={styles.description}>Enter the values for one rainfall event.</Text>
      <AppField label="Roof area (m²)" value={roofArea} onChangeText={setRoofArea} />
      <AppField label="Rainfall (mm)" value={rainfall} onChangeText={setRainfall} />
      <AppField
        label="Runoff coefficient"
        value={runoffCoefficient}
        onChangeText={setRunoffCoefficient}
        hint="Typical roof range: 0.75–0.95"
      />
      <AppField
        label="System loss fraction"
        value={systemLossFraction}
        onChangeText={setSystemLossFraction}
        hint="Enter 0.10 for a 10% loss"
      />
      <View style={styles.result}>
        <Text style={styles.resultLabel}>Estimated collection</Text>
        <Text style={styles.resultValue}>
          {litres === null ? '—' : `${litres.toLocaleString(undefined, { maximumFractionDigits: 0 })} L`}
        </Text>
        <Text style={styles.resultHint}>Area × rainfall × runoff × (1 − losses)</Text>
      </View>
      <AppButton label="Save calculation" onPress={save} />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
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
  result: {
    backgroundColor: '#DCEEEE',
    borderRadius: 18,
    padding: 20,
  },
  resultLabel: {
    color: '#4E6869',
    fontSize: 14,
    fontWeight: '700',
  },
  resultValue: {
    color: '#177B86',
    fontSize: 34,
    fontWeight: '900',
    marginTop: 4,
  },
  resultHint: {
    color: '#607778',
    fontSize: 13,
    marginTop: 6,
  },
});
