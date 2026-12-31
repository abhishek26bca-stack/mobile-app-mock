import { useRouter } from 'expo-router';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../../src/auth/AuthContext';
import { AppButton } from '../../src/components/ui/AppButton';
import { AppCard } from '../../src/components/ui/AppCard';
import { AppHeader } from '../../src/components/ui/AppHeader';
import { AppScreen } from '../../src/components/ui/AppScreen';
import { useTheme } from '../../src/theme/ThemeContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { user, configured, signOut } = useAuth();

  async function logout() {
    await signOut();
    router.replace('/auth');
  }

  return (
    <AppScreen>
      <AppHeader title="Profile" subtitle="Account and privacy" />
      <AppCard>
        {configured && user ? (
          <>
            <Text style={[styles.label, { color: colors.textMuted }]}>Signed in as</Text>
            <Text style={[styles.email, { color: colors.text }]}>{user.email}</Text>
            <AppButton label="Logout" onPress={() => void logout()} />
          </>
        ) : (
          <>
            <Text style={[styles.title, { color: colors.text }]}>Guest session</Text>
            <Text style={[styles.description, { color: colors.textMuted }]}>Sign in to keep private notes and synchronize account data.</Text>
            <AppButton label={configured ? 'Login or register' : 'Configure authentication'} onPress={() => router.push('/auth')} />
          </>
        )}
      </AppCard>
      <AppCard>
        <Text style={[styles.title, { color: colors.text }]}>Privacy</Text>
        <Text style={[styles.description, { color: colors.textMuted }]}>
          Personal notes are scoped to the authenticated account. The public plant catalogue remains readable without login.
        </Text>
      </AppCard>
      <AppButton
        label="Reset password"
        tone="secondary"
        onPress={() => {
          if (!configured) Alert.alert('Configuration required', 'Set public Supabase environment variables first.');
          else router.push('/auth');
        }}
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 13, fontWeight: '700', textTransform: 'uppercase' },
  email: { fontSize: 18, fontWeight: '800', marginBottom: 18, marginTop: 4 },
  title: { fontSize: 18, fontWeight: '800' },
  description: { fontSize: 14, lineHeight: 21, marginBottom: 18, marginTop: 6 },
});
