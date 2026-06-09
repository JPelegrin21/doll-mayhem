import { Colors } from '@/constants/colors';
import { StyleSheet, Text, View } from 'react-native';

// TODO: añadir guard de auth cuando tengamos estado de sesión real
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Doll Mayhem</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Epilogue_900Black',
    fontSize: 48,
    color: Colors.primary,
    textTransform: 'uppercase',
    fontStyle: 'italic',
  },
});