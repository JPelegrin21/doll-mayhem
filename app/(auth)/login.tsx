import { Colors } from '@/constants/colors';
import { useAuthStore } from '@/src/store/authStore';
import * as Google from 'expo-auth-session/providers/google';
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
    const setToken = useAuthStore((s) => s.setToken);
    const [_request, response, _promptAsync] = Google.useAuthRequest({
        webClientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID_WEB,
        iosClientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID_IOS,
    });

    useEffect(() => {
        if (response?.type === 'success') {
            const token = response.authentication?.accessToken ?? '';
            setToken(token);
            // TODO: cuando Doll.Server esté listo, sustituir por:
            // const idToken = response.authentication?.idToken;
            // await authApi.loginWithGoogle(idToken); → servidor pone httpOnly cookie
            // authStore.setAuthenticated(true)        → ya no se guarda token aquí
            router.replace('/(tabs)');
        }
    }, [response, setToken]);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Doll{'\n'}Mayhem</Text>
            <Text style={styles.subtitle}>Your gothic doll universe</Text>

            {/* TODO: restaurar onPress={() => promptAsync()} y disabled={!request} cuando el QR funcione */}
            {/* TODO: cuando Doll.Server esté listo, el setToken('dev-token') debe sustituirse por la llamada real a authApi y guardar el estado en Zustand via authStore */}
            <TouchableOpacity
                style={styles.button}
                onPress={() => { setToken('dev-token'); router.replace('/(tabs)'); }}>
                <Text style={styles.buttonText}>Login with Google</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
    },
    title: {
        fontFamily: 'Epilogue_900Black',
        fontSize: 72,
        color: Colors.primary,
        textTransform: 'uppercase',
        fontStyle: 'italic',
        textAlign: 'center',
        lineHeight: 72,
        marginBottom: 12,
    },
    subtitle: {
        fontFamily: 'SpaceGrotesk_400Regular',
        fontSize: 16,
        color: Colors.textSecondary,
        marginBottom: 64,
        textTransform: 'uppercase',
        letterSpacing: 4,
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 16,
        paddingHorizontal: 48,
        shadowColor: Colors.accent,
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 0,
    },
    buttonText: {
        fontFamily: 'SpaceGrotesk_700Bold',
        fontSize: 14,
        color: Colors.background,
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
});