import {useFonts, PlusJakartaSans_400Regular, PlusJakartaSans_600SemiBold} from '@expo-google-fonts/plus-jakarta-sans';
import {Pressable, Modal, Text, View, Image, StyleSheet, ScrollView, TouchableOpacity, TextInput} from 'react-native';
import AppText from '../../src/components/AppText';
import {Ionicons, Feather, FontAwesome} from '@expo/vector-icons';
import {useState} from 'react';
import WindChimeScreen from '../../src/screens/WindChimeScreen';
import GratitudeScreen from '../../src/screens/GratitudeScreen';
import MountainScreen from '../../src/screens/MountainScreen';
import GroundingScreen from '../../src/screens/GroundingScreen';
import {Gaegu_400Regular} from '@expo-google-fonts/gaegu';
import {lotusStages} from '../../src/data/GardenStages.ts';
import {saveData, loadData, keys} from '../../src/utils/storage.ts';

import PunchCardScreen from '../../src/screens/PunchCardScreen';


export default function HomeScreen() {
  const [showWindChime, setShowWindChime] = useState(false);
  const [showMountain, setShowMountain] = useState(false);
  const [showGratitude, setShowGratitude] = useState(false);
  const [showGrounding, setShowGrounding] = useState(false);
  

  const [gardenTokensValue, setGardenTokensValue] = useState(2);
  const [selectedCard, setSelectedCard] = useState<'mind' | 'bound' | 'calm' | null>(null);
  const [punches, setPunches] = useState({ mind: 0, bound: 0, calm: 0 });
  const [modalVisible, setModalVisible] = useState(false);
  

  const [username, setUsername] = useState('Friend');
  const [tempName, setTempName] = useState(username);

  const [isLoaded, setIsLoaded] = useState(false);

  let currentLotus = lotusStages[0];

  if (gardenTokensValue < 5){
    currentLotus = lotusStages[0];
  }
  else if (gardenTokensValue < 9){
    currentLotus = lotusStages[1];
  }
  else{
    currentLotus = lotusStages[2];
  }
  
  const [fontsLoaded, fontError] = useFonts({ PlusJakartaSans_400Regular, PlusJakartaSans_600SemiBold, Gaegu_400Regular });
  const [lastGratitudeDate, setLastGratitudeDate] = useState<string|null>(null);

  function handleExerciseFinish(){
    const today = new Date().toDateString();
    setShowWindChime(false);
    setShowGrounding(false);
    if (lastGratitudeDate !== today){
      setLastGratitudeDate(today);
      setShowGratitude(true); 
    }
  }

  function greeting(){
    const hour = new Date().getHours()

    if (hour >= 21 || hour < 5){
      return "Night";
    }
    if (hour >= 18 && hour < 21){
      return "Evening";
    }
    if (hour >= 12 && hour < 18){
      return "Lovely Afternoon";
    } 
    if ( hour < 12){
      return "Morning";
    }
  }

  useEffect(() => {
    const loadEverything = async() => {
      const currentTokens = await loadData(keys.tokens, 3);
      setGardenTokensValue(currentTokens);
      const currentName = await loadData(keys.username, 'Friend');
      setUsername(currentName);
      const currentPunches = await loadData(keys.punches, { mind: 0, bound: 0, calm: 0 });
      setPunches(currentPunches);
      setIsLoaded(true);
    }
    loadEverything();
  }, []);


  useEffect(() => {
    if (!isLoaded) return;
    const saveEverything = async() => { // As saveData will not return anything just call it, do not assign it
      await saveData(keys.tokens, gardenTokensValue);
      await saveData(keys.username, username);
      await saveData(keys.punches, punches);
    }
    saveEverything();
  }, [isLoaded, gardenTokensValue, username, punches]);

  if (!fontsLoaded && !fontError) return null;


  return (
  <ScrollView style={styles.Overall}>
    
    {/* <========  Header   ========>  */}
    <View style={styles.topHeader}>
      <AppText style={styles.greeting}> {greeting()} , <AppText style={styles.name}>{username}</AppText> <TouchableOpacity onPress={() => { setTempName(username); setModalVisible(true); }}><AppText>✎</AppText></TouchableOpacity> </AppText>
      <View style={styles.micStatusContainer}>
        <FontAwesome name='circle' size={7} color='#D9D9D9'/>
        <AppText style={styles.micStatusText}>Stay hydrated, {username}</AppText>
      </View>
    </View>
    
    {/* <========  Microphone   ========>  */}
    <View style={styles.microphoneContainer}>
      <Image style={{ width: 201, height: 201 }} source={require('../../assets/images/microphone-teal.png') }/>
      <AppText style={styles.microphoneText}> start calm listening </AppText>
    </View>

    {/* <========  Section 1: Quick Excercises   ========> */}
    <View>

      <View style={styles.quickExcHeader}>
        
        <AppText style={styles.quickExcHeading}>Quick exercises</AppText>
        
        <Pressable onPress={() => {}}> {/* For the later version: see all  */}
          <AppText style={[styles.seeAll, {color:'#9B9B9B'}]}>tap one</AppText>
        </Pressable>
      </View>

      
      
      <View style={styles.quickExcContainer}>
          
        {/* Item 1: ShowWindChime */}
        <View style={styles.quickExcItems}>
          <Pressable onPress={() => {setShowWindChime(true)}}>
            <Image style={{ width: 106, height: 194, transform: [{ translateX: 0 }],  }} source={require('../../assets/images/flower-pot.png') }/>
            <AppText style={styles.quickExcText}>breathe in {'\n'}with chime</AppText>
          </Pressable>
        </View>
          
        

        {/* Item 2: ShowMountain  */}
        
        <View style={styles.quickExcItems}>
          <Pressable onPress={() => {setShowMountain(true)}}>
            <Image style={{ width: 107, height: 200 }} source={require('../../assets/images/mountain-cup.png') }/>
            <AppText style={styles.quickExcText}>tea on mountain</AppText>
          </Pressable>
        </View>
        
          
        {/* Item 3: ShowGrounding  */}
        
        <View style={styles.quickExcItems}>
          <Pressable onPress={() => {setShowGrounding(true)}}>
            <Image style={{ width: 107, height: 200 }} source={require('../../assets/images/forest-cloud.png') }/>
            <AppText style={styles.quickExcText}>54321 grounding</AppText>
          </Pressable>
        </View>
      </View>

    </View>

    {/* <========  Section 2: Return to nature   ========>  */}
    <View>
      <View style={styles.natureHeader}>
        <AppText style={styles.natureHeading}>Daily punch cards</AppText>
        
        <Pressable onPress={() => {}}> {/* Got work to do here  */}
          <AppText style={[styles.seeAll, {color:'#9B9B9B'}]}>tap one</AppText>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.natureContainer} horizontal showsHorizontalScrollIndicator={false}>
        <Pressable onPress={() => setSelectedCard('mind')}>
          <Image style={styles.natureImage} source={require('../../assets/images/thumb-punch-mind.png')} />
          <View style={styles.natureText}>
            <AppText style={natureText.heading}>did one thing mindfully</AppText>
            <AppText style={natureText.description}>one calm moment, fully yours</AppText>
          </View>
        </Pressable>

        <Pressable onPress={() => setSelectedCard('bound')}>
          <Image style={styles.natureImage} source={require('../../assets/images/thumb-punch-bound.png')} />
          <View style={styles.natureText}>
            <AppText style={natureText.heading}>kept one boundary</AppText>
            <AppText style={natureText.description}>calm starts with clear boundaries</AppText>
          </View>
        </Pressable>

        <Pressable onPress={() => setSelectedCard('calm')}>
          <Image style={styles.natureImage} source={require('../../assets/images/thumb-punch-calm.png')} />
          <View style={styles.natureText}>
            <AppText style={natureText.heading}>chose calm over heat</AppText>
            <AppText style={natureText.description}>every quiet pause builds strength</AppText>
          </View>
        </Pressable>
      </ScrollView>


    </View>

    {/* Section 3: Your calm flower  */}
    <View>
      <View style={styles.gardenHeader}>
        <AppText style={styles.gardenHeading}>Your calm flower</AppText>
        <Pressable onPress={() => {}}> {/* Got work to do here  */}
          <AppText style={styles.seeAll}>enter</AppText>
        </Pressable>
      </View>
      <AppText style={styles.gardenDescription}>
        <AppText>Twelve calm drops nurture{"\n"}
one water lily to bloom.</AppText>
      </AppText>
      <View style={styles.gardenItems}>
        <Image source={currentLotus} style={{width:200, height:200, zIndex: 1, transform: [{ translateX: 10 }]}}/>
        <Image style={{ width: 300, height: 300, position:'absolute', transform: [{ translateX: -10 }]}} source={require('../../assets/images/calm-leaves.png') }/>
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

    {/* Item Y : ShowGratitude  */}
    <Modal visible={showGratitude} animationType="slide" onRequestClose={() => setShowGratitude(false)}>
      <GratitudeScreen onClose={() => {setGardenTokensValue((prev) => Math.min(prev + 1, 12)); setShowGratitude(false);}}/>
    </Modal>

    <Modal visible={showMountain} animationType="slide" onRequestClose={() => setShowMountain(false)}>
      <MountainScreen onBack={() => setShowMountain(false)}/>
    </Modal>

    <Modal visible={showGrounding} animationType="slide" onRequestClose={() => setShowGrounding(false)}>
      <GroundingScreen onBack={() => setShowGrounding(false)} onFinish={handleExerciseFinish}/> 
    </Modal>

    <Modal visible={selectedCard !== null} animationType="slide" onRequestClose={() => setSelectedCard(null)}>
      {selectedCard && (
        <PunchCardScreen
          cardId={selectedCard}
          count={punches[selectedCard]}
          onPunch={() =>
            setPunches((prev) => ({
              ...prev,
              [selectedCard]: Math.min(prev[selectedCard] + 1, 12),
            }))
          }
          onBack={() => setSelectedCard(null)}
        />
      )}
    </Modal>

    <Modal transparent animationType="fade" visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.4)'}}>
        <View style={{width: '85%', padding: 20, borderRadius: 16, backgroundColor: '#FFFFFF'}}>
          <TextInput value={tempName} onChangeText={setTempName} autoFocus maxLength={10}/>
          <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 16 }}>
            <Pressable onPress={() => setModalVisible(false)}>
              <AppText>Cancel</AppText>
            </Pressable>
            <Pressable onPress={() => { if (tempName.trim()) { setUsername(tempName.trim()); } setModalVisible(false); }}>
              <AppText>Save</AppText>
            </Pressable>
          </View>
        </View>
      </View>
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
    backgroundColor: '#F2F4F4',
    borderWidth: 1, 
    borderColor: '#D9D9D9',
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
    backgroundColor: '#ede8b0',
    borderWidth: 1, 
    borderColor: '#E3E8E8',
    width: 268,
    height: 151,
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
    backgroundColor: '#F2F4F4',
    borderWidth: 1, 
    borderColor: '#E3E8E8',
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