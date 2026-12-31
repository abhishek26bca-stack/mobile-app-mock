import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput } from 'react-native';
import { useAuth } from '../../src/auth/AuthContext';
import { AppButton } from '../../src/components/ui/AppButton';
import { AppCard } from '../../src/components/ui/AppCard';
import { AppHeader } from '../../src/components/ui/AppHeader';
import { AppScreen } from '../../src/components/ui/AppScreen';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { plants } from '../../src/data/plants';
import { useTheme } from '../../src/theme/ThemeContext';

type Note = {
  id: string;
  plantId: string;
  body: string;
  createdAt: string;
  updatedAt: string;
};

export default function NotesScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { user, configured } = useAuth();
  const [plantId, setPlantId] = useState(plants[0]?.id ?? '');
  const [body, setBody] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const storageKey = `native-plants-notes:${user?.id ?? 'guest-demo'}`;

  useEffect(() => {
    void AsyncStorage.getItem(storageKey)
      .then((value) => setNotes(value ? (JSON.parse(value) as Note[]) : []))
      .catch(() => setNotes([]));
  }, [storageKey]);

  async function saveNote() {
    if (!body.trim()) {
      Alert.alert('Add a note', 'Notes cannot be empty.');
      return;
    }
    const now = new Date().toISOString();
    const next = editingId
      ? notes.map((note) => (note.id === editingId ? { ...note, body: body.trim(), updatedAt: now } : note))
      : [{ id: `${Date.now()}`, plantId, body: body.trim(), createdAt: now, updatedAt: now }, ...notes];
    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(next));
      setNotes(next);
      setBody('');
      setEditingId(null);
    } catch {
      Alert.alert('Unable to save note');
    }
  }

  async function removeNote(id: string) {
    const next = notes.filter((note) => note.id !== id);
    await AsyncStorage.setItem(storageKey, JSON.stringify(next));
    setNotes(next);
  }

  function edit(note: Note) {
    setEditingId(note.id);
    setPlantId(note.plantId);
    setBody(note.body);
  }

  if (!configured) {
    return (
      <AppScreen>
        <AppHeader title="My notes" subtitle="Private notes require authentication" />
        <EmptyState title="Sign in to use notes" message="Configure Supabase, then sign in to keep private plant observations." />
        <AppButton label="Open authentication" onPress={() => router.push('/auth')} />
      </AppScreen>
    );
  }

  if (!user) {
    return (
      <AppScreen>
        <AppHeader title="My notes" subtitle="Private plant observations" />
        <EmptyState title="Authentication required" message="Sign in to create, edit, and view your personal notes." />
        <AppButton label="Login or register" onPress={() => router.push('/auth')} />
      </AppScreen>
    );
  }

  return (
    <AppScreen>
      <AppHeader title="My notes" subtitle={`${notes.length} observation${notes.length === 1 ? '' : 's'}`} />
      <AppCard>
        <Text style={[styles.label, { color: colors.text }]}>Plant</Text>
        {plants.map((plant) => (
          <Text
            key={plant.id}
            onPress={() => setPlantId(plant.id)}
            style={[
              styles.plantChoice,
              { color: plantId === plant.id ? colors.onPrimary : colors.text, backgroundColor: plantId === plant.id ? colors.primary : colors.surfaceMuted },
            ]}
          >
            {plant.commonName}
          </Text>
        ))}
        <Text style={[styles.label, { color: colors.text }]}>Observation</Text>
        <TextInput
          accessibilityLabel="Plant observation"
          multiline
          onChangeText={setBody}
          placeholder="What did you observe?"
          placeholderTextColor={colors.textMuted}
          style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
          value={body}
        />
        <AppButton label={editingId ? 'Update note' : 'Create note'} onPress={saveNote} disabled={!body.trim()} />
      </AppCard>
      {notes.length === 0 ? (
        <EmptyState title="No notes yet" message="Add a plant observation above." />
      ) : (
        notes.map((note) => {
          const plant = plants.find((item) => item.id === note.plantId);
          return (
            <AppCard key={note.id}>
              <Text style={[styles.plantName, { color: colors.primaryStrong }]}>{plant?.commonName ?? 'Plant'}</Text>
              <Text style={[styles.note, { color: colors.text }]}>{note.body}</Text>
              <Text style={[styles.timestamp, { color: colors.textMuted }]}>
                Updated {new Date(note.updatedAt).toLocaleString()}
              </Text>
              <AppButton label="Edit" tone="secondary" onPress={() => edit(note)} />
              <AppButton label="Delete" tone="secondary" onPress={() => void removeNote(note.id)} />
            </AppCard>
          );
        })
      )}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 15, fontWeight: '700', marginBottom: 8, marginTop: 8 },
  plantChoice: { borderRadius: 12, marginBottom: 6, paddingHorizontal: 12, paddingVertical: 9 },
  input: { borderRadius: 18, borderWidth: 1, fontSize: 16, minHeight: 110, marginBottom: 16, padding: 14, textAlignVertical: 'top' },
  plantName: { fontSize: 14, fontWeight: '800' },
  note: { fontSize: 15, lineHeight: 22, marginTop: 8 },
  timestamp: { fontSize: 12, marginBottom: 12, marginTop: 6 },
});
