import { Colors } from '@/constants/colors';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.background,
          borderTopColor: Colors.primary,
          borderTopWidth: 2,
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarLabelStyle: {
          fontFamily: 'SpaceGrotesk_700Bold',
          fontSize: 10,
          textTransform: 'uppercase',
        },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="second-hand" options={{ title: 'Second Hand' }} />
      <Tabs.Screen name="custom" options={{ title: 'Custom' }} />
      <Tabs.Screen name="assets" options={{ title: 'Assets' }} />
    </Tabs>
  );
}