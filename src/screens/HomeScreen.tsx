import { Text, View, StyleSheet } from 'react-native';
import { Platform } from 'react-native';

export default function HomeScreen() {

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>Morning, <Text style={styles.name}>Jacqueline</Text></Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: Platform.select({
      android: 'PlusJakartaSans_400Regular',
      ios: 'Inter-Black',
    }),
  },
  greeting: {
    fontSize: 24,
  },
  name: {
    fontSize: 24,
  }
});
