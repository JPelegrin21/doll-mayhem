import { Colors } from '@/constants/colors';
import { Redirect } from 'expo-router';
import { StyleSheet, /*Text, View*/ } from 'react-native';

// export default function HomeScreen() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Doll Mayhem</Text>
//     </View>
//   );
// }

export default function HomeScreen() {
  return <Redirect href="/(auth)/login" />;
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