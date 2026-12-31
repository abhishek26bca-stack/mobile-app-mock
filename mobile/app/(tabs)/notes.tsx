import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Alert, Text, TextInput, StyleSheet } from 'react-native';
import { AppButton } from '../../src/components/ui/AppButton';
import { AppCard } from '../../src/components/ui/AppCard';
import { AppHeader } from '../../src/components/ui/AppHeader';
import { AppScreen } from '../../src/components/ui/AppScreen';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { useTheme } from '../../src/theme/ThemeContext';

const NOTES_KEY = 'native-plants-notes';

export default function NotesScreen() {
  const { colors } = useTheme();
  const [note, setNote] = useState('');
  const [notes, setNotes] = useState<string[]>([]);

  useEffect(() => {
    void AsyncStorage.getItem(NOTES_KEY)
      .then((value) => setNotes(value ? (JSON.parse(value) as string[]) : []))
      .catch(() => setNotes([]));
  }, []);

  async function addNote() {
    const trimmed = note.trim();
    if (!trimmed) return;
    const next = [trimmed, ...notes];
    try {
      await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(next));
      setNotes(next);
      setNote('');
    } catch {
      Alert.alert('Unable to save note');
    }
  }

  return (
    <AppScreen>
      <AppHeader title="Field notes" subtitle="Keep observations about plants you find" />
      <AppCard>
        <Text style={[styles.label, { color: colors.text }]}>New observation</Text>
        <TextInput
          accessibilityLabel="New plant observation"
          multiline
          onChangeText={setNote}
          placeholder="What did you notice?"
          placeholderTextColor={colors.textMuted}
          style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
          value={note}
        />
        <AppButton label="Save note" onPress={addNote} disabled={!note.trim()} />
      </AppCard>
      {notes.length === 0 ? (
        <EmptyState title="No notes yet" message="Add your first field observation above." />
      ) : (
        notes.map((item, index) => (
          <AppCard key={`${item}-${index}`}>
            <Text style={[styles.note, { color: colors.text }]}>{item}</Text>
          </AppCard>
        ))
      )}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 15, fontWeight: '700' },
  input: {
    borderRadius: 18,
    borderWidth: 1,
    fontSize: 16,
    minHeight: 110,
    marginBottom: 16,
    marginTop: 8,
    padding: 14,
    textAlignVertical: 'top',
  },
  note: { fontSize: 15, lineHeight: 22 },
});
