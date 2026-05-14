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
      {/* SUGERENCIA: Perfiles de artistas/makers — la gente compra a personas, no a catálogos */}
      {/* <Tabs.Screen name="makers" options={{ title: 'Makers' }} /> */}
      {/* SUGERENCIA: Feed visual de muñecas terminadas — descubrimiento e inspiración */}
      {/* <Tabs.Screen name="gallery" options={{ title: 'Gallery' }} /> */}
      {/* SUGERENCIA: Lista de deseos del usuario — retención básica en producto visual */}
      {/* <Tabs.Screen name="wishlist" options={{ title: 'Wishlist' }} /> */}
    </Tabs>
  );
}