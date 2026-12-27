import {useFonts, PlusJakartaSans_400Regular, PlusJakartaSans_600SemiBold} from '@expo-google-fonts/plus-jakarta-sans';
import {Pressable, Modal, Text, View, Image, StyleSheet, ScrollView} from 'react-native';
import AppText from '../../src/components/AppText';
import {Ionicons, Feather, FontAwesome} from '@expo/vector-icons';
import {useState} from 'react';
import WindChimeScreen from '../../src/screens/WindChimeScreen';
import GratitudeScreen from '../../src/screens/GratitudeScreen';
import MountainScreen from '../../src/screens/MountainScreen';

export default function HomeScreen() {
  const [showWindChime, setShowWindChime] = useState(false);
  const [showMountain, setShowMountain] = useState(false);
  const [showGratitude, setShowGratitude] = useState(false);
  const [gardenTokensValue, setGardenTokensValue] = useState(3);
  const [username, setUsername] = useState('Jacqueline');
  const [fontsLoaded, fontError] = useFonts({ PlusJakartaSans_400Regular, PlusJakartaSans_600SemiBold });
  const [lastGratitudeDate, setLastGratitudeDate] = useState<string|null>(null);
  

  function handleExerciseFinish(){
    const today = new Date().toDateString();
    setShowWindChime(false);
    if (lastGratitudeDate !== today){
      setLastGratitudeDate(today);
      setShowGratitude(true);
    }
  }

  if (!fontsLoaded && !fontError) return null;

  return (
  <ScrollView style={styles.Overall}>
    {/* Header */}
    <View style={styles.topHeader}>
      <AppText style={styles.greeting}>Morning, <Text style={styles.name}>{username}</Text> </AppText>
      <View style={styles.micStatusContainer}>
        <FontAwesome name='circle' size={7} color='#D9D9D9'/>
        <AppText style={styles.micStatusText}>mic off - tap to check in</AppText>
      </View>
    </View>
    
    {/* Microphone */}
    <View style={styles.microphoneContainer}>
      <Image style={{ width: 201, height: 201 }} source={require('../../assets/images/microphone-teal.png') }/>
      <AppText style={styles.microphoneText}> start calm listening </AppText>
    </View>

    {/* Section 1: Quick Excercises  */}
    <View>
      <View style={styles.quickExcHeader}>
        <AppText style={styles.quickExcHeading}>Quick exercises</AppText>
        <Pressable onPress={() => {}}> {/* Got work to do here  */}
          <AppText style={styles.seeAll}>see all</AppText>
        </Pressable>
      </View>

      <View style={styles.quickExcContainer}>
        <Pressable onPress={() => {setShowWindChime(true)}}>
          <View style={styles.quickExcItems}>
              <Image style={{ width: 107, height: 200 }} source={require('../../assets/images/microphone-teal.png') }/>
              <AppText style={styles.quickExcText}>breathe in with chime</AppText>
          </View>
        </Pressable>

        <Pressable onPress={() => {setShowMountain(true)}}>
          <View style={styles.quickExcItems}>
            <Image style={{ width: 107, height: 200 }} source={require('../../assets/images/microphone-teal.png') }/>
            <AppText style={styles.quickExcText}>meditate on Drift mountain</AppText>
          </View>
        </Pressable>
        
        <View style={styles.quickExcItems}>
            <Image style={{ width: 107, height: 200 }} source={require('../../assets/images/microphone-teal.png') }/>
            <AppText style={styles.quickExcText}>54321 grounding</AppText>
        </View>
      </View>

    </View>

    {/* Section 2: Return to nature  */}
    <View>
      <View style={styles.natureHeader}>
        <AppText style={styles.natureHeading}>Return to nature</AppText>
        <Pressable onPress={() => {}}> {/* Got work to do here  */}
          <AppText style={styles.seeAll}>see all</AppText>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.natureContainer} horizontal showsHorizontalScrollIndicator={false}>
        <View>
          <Image style={styles.natureImage} source={require('../../assets/images/microphone-teal.png') }/>
          <View style={styles.natureText}>
              <AppText style={natureText.heading}>stream lake track</AppText>
              <AppText style={natureText.description}>a walk in the forest</AppText>
            </View>
        </View>
        <View>
          <Image style={styles.natureImage} source={require('../../assets/images/microphone-teal.png') }/>
          <View style={styles.natureText}>
              <AppText style={natureText.heading}>classical music</AppText>
              <AppText style={natureText.description}>orchestral return to nature</AppText>
            </View>
        </View>
        <View>
          <Image style={styles.natureImage} source={require('../../assets/images/microphone-teal.png') }/>
          <View style={styles.natureText}>
              <AppText style={natureText.heading}>stream lake track</AppText>
              <AppText style={natureText.description}>a walk in the forest</AppText>
            </View>
        </View>
      </ScrollView>

    </View>

    {/* Section 3: Your calm garden  */}
    <View>
      <View style={styles.gardenHeader}>
        <AppText style={styles.gardenHeading}>Your calm garden</AppText>
        <Pressable onPress={() => {}}> {/* Got work to do here  */}
          <AppText style={styles.seeAll}>enter</AppText>
        </Pressable>
      </View>
      <AppText style={styles.gardenDescription}>
        <AppText>Twelve calm drops nurture{"\n"}
one water lily to bloom.</AppText>
      </AppText>
      <View style={styles.gardenItems}>
        <AppText>user garden here</AppText> {/* Got work to do here  */}
      </View>
      <View style={styles.gardenTokens}>
        <Image style={{ width: 24, height: 26 }} source={require('../../assets/images/garden-tokens.png') }/>
        <AppText>{gardenTokensValue}/12</AppText>
      </View>
    </View>

    {/* Section 4: Patterns & Insights  */}
    <View>
      <View style={styles.insightsHeader}>
        <AppText style={styles.insightsHeading}>Patterns & Insights</AppText>
      </View>
      <AppText style={styles.insightsDescription}>
        <AppText>What moves your water</AppText>
      </AppText>
      
      <View>
        <Pressable style={styles.insightsButton} onPress={() => {}}> {/* Got work to do here  */}
          <AppText style={styles.insightText}>View dashboard</AppText>
        </Pressable>
      </View>
    </View>


    {/* Section 5: A gentle reminder  */}
    <View style={styles.reminderContainer}>
        <View style={styles.reminderHeader}>
          <AppText style={styles.reminderHeading}>A gentle reminder</AppText>
        </View>
        <AppText style={styles.reminderDescription}>
          <AppText>Sending you love</AppText>
        </AppText>
        <View style={styles.reminderItems}>
          <AppText style={styles.reminderText}>A single slow breath creates enough space between what happens and how you respond.</AppText> {/* Got work to do here  */}
        </View>
    </View>

    {/* Support & Review  */}
    <View style={styles.supportContainer}>
      <Pressable onPress={() => {}}> {/* Got work to do here  */}
        <AppText style={styles.supportText}>Support Drift  </AppText>
      </Pressable>
      <Pressable onPress={() => {}}> {/* Got work to do here  */}
        <AppText style={styles.supportText}>·  Leave a review</AppText>
      </Pressable>
    </View>
    
    <Modal visible={showWindChime} animationType="slide" onRequestClose={() => setShowWindChime(false)}>
      <WindChimeScreen onBack={() => setShowWindChime(false)} onFinish={handleExerciseFinish}/>
    </Modal>

    <Modal visible={showGratitude} animationType="slide" onRequestClose={() => setShowGratitude(false)}>
      <GratitudeScreen onClose={() => {setGardenTokensValue((prev) => Math.min(prev + 1, 12)); setShowGratitude(false);}}/>
    </Modal>

    <Modal visible={showMountain} animationType="slide" onRequestClose={() => setShowMountain(false)}>
      <MountainScreen onBack={() => setShowMountain(false)}/>
    </Modal>

  </ScrollView>
  
  );
}

const styles = StyleSheet.create({
  Overall:{
    paddingHorizontal: 40,  // If got time, do padding Horizontal 
    flex: 1, // for each of them, otherwise no needed 
  },
  topHeader: {
    backgroundColor: '#fff',
    paddingTop: 150,
    alignItems: 'flex-start',
    justifyContent: 'flex-start'
  },
  greeting: {
    fontSize: 24,
  },
  name: {
    fontSize: 24,
    color: '#7CA9A2',
  },
  micStatusText: {
    color: '#160606',
    fontSize: 14,
  },
  micStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 11,
    gap: 8
  },
  microphoneText: {
    color: '#7CA9A2',
    fontSize: 16,
    marginTop: 23,
  },
  microphoneContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 102,
  },
  quickExcHeader: {
    marginTop: 83,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickExcHeading: {
    fontSize: 16,
  },
  seeAll: {
    fontSize:12,
    color:'#689CA5',
  },
  quickExcContainer:{
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickExcItems: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#D9D9D9',
    width: 107,
    height: 272,
    borderRadius: 20,
    marginTop: 24,
  },
  quickExcText: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
    textAlign: 'center',
    fontSize: 14,
  },
  natureHeader: {
    marginTop: 83,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  natureHeading: {
    fontSize: 16,
  },
  natureContainer:{
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  natureImage: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#D9D9D9',
    width: 256,
    height: 158,
    borderRadius: 20,
    marginTop: 24,
    marginRight: 15,
  },
  gardenHeader: {
    marginTop: 83,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  gardenHeading: {
    fontSize: 16,
  },
  gardenItems: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#D9D9D9',
    width: 342,
    height: 249,
    borderRadius: 20,
    marginTop: 24,
    
  },
  gardenTokens: {
    marginTop: 9,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    gap: 11,
    marginRight: 24,
    color: '#6D6D6D',
  },
  gardenDescription: {
    color: '#6D6D6D',
    fontSize: 12,
    marginTop: 8,
  },
  insightsHeader: {
    marginTop: 83,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  insightsHeading: {
    fontSize: 16,
  },
  insightsDescription: {
    color: '#6D6D6D',
    fontSize: 12,
    marginTop: 8,
  },
  insightsButton: {
    flex: 1, 
    width: 247, 
    height: 41, 
    backgroundColor:'#87B9B5', 
    borderRadius: 15, 
    marginTop: 28,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    paddingTop: 9
  },
  insightText: {
    color: '#FFFFFF',
    flex: 1,
    fontSize: 15,
  },
  reminderHeader: {
    marginTop: 83,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  reminderHeading: {
    fontSize: 16,
  },
  reminderDescription: {
    color: '#6D6D6D',
    fontSize: 12,
    marginTop: 8,
  },
  reminderItems: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#D9D9D9',
    width: 342,
    height: 249,
    borderRadius: 20,
    marginTop: 24,
  },
  reminderText: {
    textAlign: 'center',
    width: 166
  },
  reminderContainer: {
    paddingBottom: 40
  },
  supportContainer: {
    justifyContent:'center', 
    alignItems: 'center',
    paddingBottom: 40,
    flexDirection: 'row',
  },
  supportText: {
    fontSize: 11
  }
});

const natureText = StyleSheet.create({ 
  heading: { 
    fontSize: 15,
    marginTop: 11,
  }, 
  description: { 
    color: '#6D6D6D',
    fontSize: 12,
    marginTop: 2
  } 
});