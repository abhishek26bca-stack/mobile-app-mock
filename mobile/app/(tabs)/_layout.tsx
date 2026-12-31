import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: '#2F6B45' },
        headerTintColor: '#FFFFFF',
        tabBarActiveTintColor: '#2F6B45',
        tabBarStyle: { backgroundColor: '#FFFFFF' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Plant Finder', tabBarLabel: 'Explore' }} />
      <Tabs.Screen name="notes" options={{ title: 'My notes', tabBarLabel: 'Notes' }} />
      <Tabs.Screen name="saved" options={{ title: 'Saved plants', tabBarLabel: 'Saved' }} />
      <Tabs.Screen name="guide" options={{ title: 'Field guide', tabBarLabel: 'Guide' }} />
    </Tabs>
  );
}
