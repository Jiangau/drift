import {useFonts, PlusJakartaSans_400Regular, PlusJakartaSans_600SemiBold} from '@expo-google-fonts/plus-jakarta-sans';
import { Text, View, Image, StyleSheet } from 'react-native';
import AppText from '../../src/components/AppText';
import { Ionicons, Feather } from '@expo/vector-icons';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function HomeScreen() {
  const [fontsLoaded, fontError] = useFonts({ PlusJakartaSans_400Regular, PlusJakartaSans_600SemiBold });
  if (!fontsLoaded && !fontError) return null;
  return (
  <View>
    <View style={styles.topHeader}>
      <AppText style={styles.greeting}>Morning, <Text style={styles.name}>Jacqueline</Text> </AppText>
      <View style={styles.micStatusContainer}>
        <FontAwesome name='circle' size={7} color='#D9D9D9'/>
        <AppText style={styles.micStatusText}>mic off - tap to check in</AppText>
      </View>
    </View>
    
    <View style={styles.microphoneContainer} width={201} height={201}>
      <Image source="../../assets/images/microphone-teal.png"/>
      <AppText style={styles.microphoneText}> start calm listening </AppText>
    </View>
  </View>
  );
}

const styles = StyleSheet.create({
  topHeader: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 44,
    paddingTop: 150,
    alignItems: 'flex-start',
    justifyContent: 'flex-start'
  },
  greeting: {
    fontSize: 24,
    fontFamily: 'PlusJakartaSans_400Regular'
  },
  name: {
    fontSize: 24,
    fontFamily: 'PlusJakartaSans_400Regular',
    color: '#7CA9A2',
  },
  micStatusText: {
    color: '#9B9B9B',
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 14,
    gap: 8
  },
  micStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 11,
  },
  microphoneText: {
    fontFamily: 'PlusJakartaSans_400Regular',
    color: '#7CA9A2',
    fontSize: 16,
    marginTop: 23,
  },
  microphoneContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 102,
  },
});
