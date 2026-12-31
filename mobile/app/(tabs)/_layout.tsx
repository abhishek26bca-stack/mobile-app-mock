import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: '#177B86' },
        headerTintColor: '#FFFFFF',
        tabBarActiveTintColor: '#177B86',
        tabBarStyle: { backgroundColor: '#FFFFFF' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarLabel: 'Home' }} />
      <Tabs.Screen name="calculator" options={{ title: 'Calculator', tabBarLabel: 'Calculate' }} />
      <Tabs.Screen name="history" options={{ title: 'History', tabBarLabel: 'History' }} />
      <Tabs.Screen name="guide" options={{ title: 'Water guide', tabBarLabel: 'Guide' }} />
    </Tabs>
  );
}
