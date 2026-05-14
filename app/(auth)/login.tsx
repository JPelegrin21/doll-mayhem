import { Colors } from '@/constants/colors';
import * as AuthSession from 'expo-auth-session';
import * as Google from 'expo-auth-session/providers/google';
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useEffect } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

WebBrowser.maybeCompleteAuthSession();

// En web, expo-auth-session requiere webClientId — mientras no tengamos credenciales
// reales, se usa este bypass para poder iterar UI sin bloqueo.
const IS_WEB_DEV = Platform.OS === 'web' && __DEV__;

function LoginScreenMobile() {
    const [request, response, promptAsync] = Google.useAuthRequest({
        webClientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID_WEB,
        iosClientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID_IOS,
        redirectUri: AuthSession.makeRedirectUri(),
    });

    useEffect(() => {
        if (response?.type === 'success') {
            router.replace('/(tabs)');
        }
    }, [response]);

    return (
        <TouchableOpacity
            style={styles.button}
            onPress={() => promptAsync()}
            disabled={!request}>
            <Text style={styles.buttonText}>Login with Google</Text>
        </TouchableOpacity>
    );
}

export default function LoginScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Doll{'\n'}Mayhem</Text>
            <Text style={styles.subtitle}>Your gothic doll universe</Text>

            {IS_WEB_DEV ? (
                <TouchableOpacity
                    style={[styles.button, styles.buttonDev]}
                    onPress={() => router.replace('/(tabs)')}>
                    <Text style={styles.buttonText}>Dev bypass →</Text>
                </TouchableOpacity>
            ) : (
                <LoginScreenMobile />
            )}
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
    buttonDev: {
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.primary,
    },
    buttonText: {
        fontFamily: 'SpaceGrotesk_700Bold',
        fontSize: 14,
        color: Colors.background,
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
});