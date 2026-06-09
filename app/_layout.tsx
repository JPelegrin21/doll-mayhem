import { Colors } from '@/constants/colors';
import { useAuthStore } from '@/src/store/authStore';
import {
  Epilogue_700Bold,
  Epilogue_800ExtraBold,
  Epilogue_900Black,
  useFonts,
} from '@expo-google-fonts/epilogue';
import {
  SpaceGrotesk_400Regular,
  SpaceGrotesk_700Bold,
} from '@expo-google-fonts/space-grotesk';
import { Stack, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';

SplashScreen.preventAutoHideAsync();

function AuthGuard() {
  const token = useAuthStore((s) => s.token);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    const inAuthGroup = segments[0] === '(auth)';
    if (!token && !inAuthGroup) {
      router.replace('/(auth)/login');
    } else if (token && inAuthGroup) {
      router.replace('/(tabs)');
    }
    // TODO: cuando usemos httpOnly cookie, sustituir `token` por `isAuthenticated`
    // y añadir una llamada a GET /api/auth/me al arrancar la app para verificar
    // si la cookie sigue siendo válida antes de decidir la redirección
  }, [token, segments]);

  return null;
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Epilogue_700Bold,
    Epilogue_800ExtraBold,
    Epilogue_900Black,
    SpaceGrotesk_400Regular,
    SpaceGrotesk_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      <StatusBar style="light" backgroundColor={Colors.background} />
      <AuthGuard />
      <Stack screenOptions={{ headerShown: false }} />
    </View>
  );
}