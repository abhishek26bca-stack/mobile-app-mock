import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Tab = 'home' | 'calculator' | 'history' | 'guide';

type Calculation = {
  id: string;
  roofArea: number;
  rainfall: number;
  runoffCoefficient: number;
  litres: number;
  createdAt: string;
};

const STORAGE_KEY = 'rainwater-calculations';

export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const [roofArea, setRoofArea] = useState('');
  const [rainfall, setRainfall] = useState('');
  const [runoffCoefficient, setRunoffCoefficient] = useState('0.85');
  const [history, setHistory] = useState<Calculation[]>([]);

  useEffect(() => {
    void loadHistory();
  }, []);

  async function loadHistory() {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      setHistory(saved ? (JSON.parse(saved) as Calculation[]) : []);
    } catch {
      setHistory([]);
    }
  }

  const litres = useMemo(() => {
    const area = Number(roofArea);
    const rain = Number(rainfall);
    const coefficient = Number(runoffCoefficient);
    if ([area, rain, coefficient].some((value) => !Number.isFinite(value) || value <= 0)) {
      return null;
    }
    return area * rain * coefficient;
  }, [roofArea, rainfall, runoffCoefficient]);

  async function saveCalculation() {
    if (litres === null) {
      Alert.alert('Check your values', 'Roof area, rainfall, and runoff coefficient must be positive numbers.');
      return;
    }

    const calculation: Calculation = {
      id: `${Date.now()}`,
      roofArea: Number(roofArea),
      rainfall: Number(rainfall),
      runoffCoefficient: Number(runoffCoefficient),
      litres,
      createdAt: new Date().toISOString(),
    };
    const next = [calculation, ...history];
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setHistory(next);
      setTab('history');
    } catch {
      Alert.alert('Could not save', 'The calculation could not be stored on this device.');
    }
  }

  async function clearHistory() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setHistory([]);
    } catch {
      Alert.alert('Could not clear history');
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.brand}>RainWater</Text>
        <Text style={styles.subtitle}>Collection planner</Text>
      </View>

      {tab === 'home' && (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.hero}>
            <Text style={styles.eyebrow}>READY TO PLAN?</Text>
            <Text style={styles.heroTitle}>Estimate your rainwater potential</Text>
            <Text style={styles.heroText}>
              Use roof area and rainfall to estimate how much water a storm could collect.
            </Text>
            <Pressable style={styles.primaryButton} onPress={() => setTab('calculator')}>
              <Text style={styles.primaryButtonText}>Start calculation</Text>
            </Pressable>
          </View>
          <View style={styles.statRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{history.length}</Text>
              <Text style={styles.statLabel}>Saved plans</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>Offline</Text>
              <Text style={styles.statLabel}>Local storage</Text>
            </View>
          </View>
        </ScrollView>
      )}

      {tab === 'calculator' && (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.screenTitle}>Calculator</Text>
          <Text style={styles.screenDescription}>Enter the values for one rainfall event.</Text>
          <Field label="Roof area (m²)" value={roofArea} onChangeText={setRoofArea} />
          <Field label="Rainfall (mm)" value={rainfall} onChangeText={setRainfall} />
          <Field
            label="Runoff coefficient"
            value={runoffCoefficient}
            onChangeText={setRunoffCoefficient}
            hint="Typical roof range: 0.75–0.95"
          />

          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>Estimated collection</Text>
            <Text style={styles.resultValue}>
              {litres === null ? '—' : `${litres.toLocaleString(undefined, { maximumFractionDigits: 0 })} L`}
            </Text>
            <Text style={styles.resultHint}>Area × rainfall × runoff coefficient</Text>
          </View>

          <Pressable style={styles.primaryButton} onPress={saveCalculation}>
            <Text style={styles.primaryButtonText}>Save calculation</Text>
          </Pressable>
        </ScrollView>
      )}

      {tab === 'history' && (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.titleRow}>
            <Text style={styles.screenTitle}>History</Text>
            {history.length > 0 && (
              <Pressable onPress={clearHistory}>
                <Text style={styles.clearText}>Clear</Text>
              </Pressable>
            )}
          </View>
          {history.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>No saved calculations</Text>
              <Text style={styles.screenDescription}>Saved plans will appear here on this device.</Text>
            </View>
          ) : (
            history.map((item) => (
              <View key={item.id} style={styles.historyCard}>
                <Text style={styles.historyAmount}>
                  {item.litres.toLocaleString(undefined, { maximumFractionDigits: 0 })} L
                </Text>
                <Text style={styles.historyDetail}>
                  {item.roofArea} m² · {item.rainfall} mm · {item.runoffCoefficient} runoff
                </Text>
                <Text style={styles.historyDate}>{new Date(item.createdAt).toLocaleString()}</Text>
              </View>
            ))
          )}
        </ScrollView>
      )}

      {tab === 'guide' && (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.screenTitle}>Water guide</Text>
          <View style={styles.guideCard}>
            <Text style={styles.guideTitle}>1. Measure the catchment</Text>
            <Text style={styles.guideText}>Use the horizontal roof area in square metres.</Text>
          </View>
          <View style={styles.guideCard}>
            <Text style={styles.guideTitle}>2. Enter rainfall</Text>
            <Text style={styles.guideText}>Use millimetres for the rainfall event you want to estimate.</Text>
          </View>
          <View style={styles.guideCard}>
            <Text style={styles.guideTitle}>3. Choose runoff</Text>
            <Text style={styles.guideText}>
              Metal and tiled roofs often use a coefficient from 0.75 to 0.95.
            </Text>
          </View>
          <View style={styles.noteCard}>
            <Text style={styles.noteTitle}>Planning estimate only</Text>
            <Text style={styles.guideText}>
              Real collection depends on losses, first-flush diversion, roof condition, storage, and system design.
            </Text>
          </View>
        </ScrollView>
      )}

      <View style={styles.tabBar}>
        <NavItem label="Home" active={tab === 'home'} onPress={() => setTab('home')} />
        <NavItem label="Calculate" active={tab === 'calculator'} onPress={() => setTab('calculator')} />
        <NavItem label="History" active={tab === 'history'} onPress={() => setTab('history')} />
        <NavItem label="Guide" active={tab === 'guide'} onPress={() => setTab('guide')} />
      </View>
    </SafeAreaView>
  );
}

function Field({
  label,
  value,
  onChangeText,
  hint,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  hint?: string;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        keyboardType="decimal-pad"
        placeholder="0"
        placeholderTextColor="#8AA0A1"
      />
      {hint ? <Text style={styles.fieldHint}>{hint}</Text> : null}
    </View>
  );
}

function NavItem({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable style={[styles.navItem, active && styles.navItemActive]} onPress={onPress}>
      <Text style={[styles.navText, active && styles.navTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F3F8F7' },
  header: { backgroundColor: '#177B86', paddingHorizontal: 20, paddingVertical: 18 },
  brand: { color: '#FFFFFF', fontSize: 24, fontWeight: '800' },
  subtitle: { color: '#D5F2F3', fontSize: 14, marginTop: 2 },
  content: { padding: 20, paddingBottom: 32, gap: 16 },
  hero: {
    backgroundColor: '#177B86',
    borderRadius: 24,
    padding: 22,
  },
  eyebrow: { color: '#CDEBED', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  heroTitle: { color: '#FFFFFF', fontSize: 28, fontWeight: '800', marginTop: 8 },
  heroText: { color: '#E7FAFA', fontSize: 16, lineHeight: 23, marginTop: 10 },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginTop: 20,
    paddingVertical: 14,
  },
  primaryButtonText: { color: '#177B86', fontSize: 16, fontWeight: '800' },
  statRow: { flexDirection: 'row', gap: 12 },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
  },
  statValue: { color: '#177B86', fontSize: 22, fontWeight: '800' },
  statLabel: { color: '#5E7374', fontSize: 13, marginTop: 4 },
  screenTitle: { color: '#173537', fontSize: 28, fontWeight: '800' },
  screenDescription: { color: '#5E7374', fontSize: 15, lineHeight: 22 },
  field: { gap: 7 },
  fieldLabel: { color: '#173537', fontSize: 15, fontWeight: '700' },
  input: {
    backgroundColor: '#FFFFFF',
    borderColor: '#C9DADA',
    borderRadius: 14,
    borderWidth: 1,
    color: '#173537',
    fontSize: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  fieldHint: { color: '#6C8081', fontSize: 13 },
  resultCard: { backgroundColor: '#DCEEEE', borderRadius: 18, padding: 20 },
  resultLabel: { color: '#4E6869', fontSize: 14, fontWeight: '700' },
  resultValue: { color: '#177B86', fontSize: 34, fontWeight: '900', marginTop: 4 },
  resultHint: { color: '#607778', fontSize: 13, marginTop: 6 },
  titleRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  clearText: { color: '#B34747', fontSize: 15, fontWeight: '700' },
  emptyCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 22, gap: 8 },
  emptyTitle: { color: '#173537', fontSize: 18, fontWeight: '800' },
  historyCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 18, gap: 5 },
  historyAmount: { color: '#177B86', fontSize: 24, fontWeight: '900' },
  historyDetail: { color: '#385657', fontSize: 14 },
  historyDate: { color: '#788A8B', fontSize: 12 },
  guideCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 18, gap: 6 },
  guideTitle: { color: '#173537', fontSize: 17, fontWeight: '800' },
  guideText: { color: '#5E7374', fontSize: 14, lineHeight: 21 },
  noteCard: { backgroundColor: '#FFF3D8', borderRadius: 18, padding: 18, gap: 6 },
  noteTitle: { color: '#6B5116', fontSize: 17, fontWeight: '800' },
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopColor: '#D7E4E4',
    borderTopWidth: 1,
    flexDirection: 'row',
    paddingBottom: 6,
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  navItem: { flex: 1, alignItems: 'center', borderRadius: 12, paddingVertical: 10 },
  navItemActive: { backgroundColor: '#DCEEEE' },
  navText: { color: '#687E7F', fontSize: 12, fontWeight: '700' },
  navTextActive: { color: '#177B86' },
});
