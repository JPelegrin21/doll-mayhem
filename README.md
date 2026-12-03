# Doll Mayhem

App móvil multiplataforma (iOS, Android y web) en **React Native + Expo** para la comunidad de muñecas de estilo gótico: compraventa de segunda mano, encargos personalizados y recursos para *makers*.

> Estado: en desarrollo. Ya están la navegación, el sistema de diseño, el flujo de autenticación y la estructura de pantallas; el backend propio (*Doll.Server*) está en preparación.

## Qué incluye

- **Expo Router** con rutas basadas en archivos y *typed routes*: grupo `(auth)` para el login y grupo `(tabs)` con las secciones Home, Second Hand, Custom y Assets.
- **Auth guard** global: redirige al login si no hay sesión y a las pestañas si ya la hay.
- **Login con Google** mediante `expo-auth-session` (OAuth), con IDs de cliente por variables de entorno.
- **Estado global con Zustand** (`authStore`).
- **Sistema de diseño propio**: paleta oscura con acentos rosa neón y morado, tipografías Epilogue y Space Grotesk cargadas antes de ocultar el *splash*.
- Nueva arquitectura de React Native y React Compiler activados.

## Siguientes pasos previstos

- Conectar con *Doll.Server*: el servidor validará el *ID token* de Google y emitirá un JWT en cookie `HttpOnly`, de modo que la app no guarde tokens.
- Secciones de perfiles de *makers*, galería y lista de deseos.

## Ejecutar

```bash
npm install
npx expo start
```

Variables de entorno (archivo `.env`):

```bash
EXPO_PUBLIC_GOOGLE_CLIENT_ID_WEB=...
EXPO_PUBLIC_GOOGLE_CLIENT_ID_IOS=...
```

## Stack

Expo SDK 54 · React Native 0.81 · React 19 · TypeScript · Expo Router · Zustand · expo-auth-session · React Native Reanimated
