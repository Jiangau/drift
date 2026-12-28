// Typical library import
import {View} from 'react-native';
import AppText from './src/components/AppText';
import {useFonts, PlusJakartaSans_400Regular, PlusJakartaSans_600SemiBold} from '@expo-google-fonts/plus-jakarta-sans';

// Modules import internal
import CoreScreen from './src/screens/CoreScreen';
import HomeScreen from './src/screens/HomeScreen';
import GratitudeScreen from './src/screens/GratitudeScreen';
import MountainScreen from './src/screens/MountainScreen';
import GroundingScreen from './src/screens/GroundingScreen';

// Animation Swipe work
import PagerView from 'react-native-pager-view';

// Main Application Dev
export default function App() {
  const [fontsLoaded, fontError] = useFonts({ PlusJakartaSans_400Regular, PlusJakartaSans_600SemiBold });
  if (!fontsLoaded && !fontError) return null;
  return (
    <PagerView style={{ flex: 1 }} initialPage={0} orientation="vertical">
      <View key="1">
        <CoreScreen/>
      </View>
      <View key="2">
        <HomeScreen/>
      </View>
    </PagerView>
  );
}