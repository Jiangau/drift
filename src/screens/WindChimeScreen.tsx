// Typical library
import {Pressable, useWindowDimensions, View, Text, StyleSheet, Image, Alert} from 'react-native';
import Animated, {withTiming, useSharedValue, useAnimatedStyle, Easing} from 'react-native-reanimated';
import {StatusBar} from 'expo-status-bar';
import {useState, useEffect, Suspense} from 'react';
import {Canvas} from '@react-three/fiber/native';
import * as THREE from 'three/build/three.cjs';

// src
import WindModel from '../../src/components/3d/WindModel';
import AppText from '../../src/components/AppText';
import GratitudeScreen from '../../src/screens/GratitudeScreen';

const phaseLabels = { 
    idle: 'touch the wind chime \n to feel the breeze', 
    inhale: 'draw in the cool breeze...', 
    hold: 'rest in the stillness…', 
    exhale: 'let the tension drift out…',
    done: 'well done — \n your breath has settled!',
}

// Main Application Dev
export default function WindChimeScreen({ onBack, onFinish }: { onBack: () => void; onFinish: () => void }) {
    //useState(...) takes only one arg
    //useState<...>(...) takes more than one arg and seperated it with | this sign and at the end is the default setting

    const [phase, setPhase] = useState<'idle' | 'inhale' | 'hold' | 'exhale' | 'done'>('idle'); //  what about make a whole another phrase for inhale and hold and exhale? that is tailored just for Drift? Maybe.
    const {width: screenWidth} = useWindowDimensions();
    const bubbleScale = useSharedValue(0);
    const [count, setCount] = useState(0); // cannot call useState inside a useEffect
    
    // never put useEffect inside an if block or any block
    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>; // timer will hold whatever setTimeout gives back

        if (phase === 'idle' || phase === 'done') return;
        else if (phase === 'inhale'){ // === means exact same value and the exact same type
            bubbleScale.value = withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.quad) });
            timer = setTimeout(() => {setPhase('hold')}, 4000);
        }
        else if (phase === 'hold'){
            timer = setTimeout(() => {setPhase('exhale')}, 2000);
        }
        else if (phase === 'exhale'){
            bubbleScale.value = withTiming(0, { duration: 6000, easing: Easing.inOut(Easing.quad) });
            if ((count + 1) == 5){ // debug logic
                timer = setTimeout(() => {
                    setPhase('done');
                    setCount((c) => 0);
                }, 6000);
                
            } else {
                timer = setTimeout(() => {
                    setPhase('inhale'); 
                    setCount((c) => c + 1)},
                6000);
            }
        }
        return(() => {clearTimeout(timer)});
    }, [phase]);
    


    
    const animatedStyles = useAnimatedStyle(() => {
    return {
        transform: [{ scale: 1 + bubbleScale.value * 0.25 }]
        };
    });

    const phaseText = phaseLabels[phase];

    return (

    <View style={styles.container} onTouchStart={() => {
            if (phase == 'idle'){
                setPhase('inhale');
            }
        }}> 

        {/* <======   WIND CHIME 3D  ======> */}
        <Canvas style={styles.wind} gl={{alpha: true, antialias:false}}>
            {/* lighting */}
            <ambientLight color={0xfcfcfc} intensity={2} />
            <directionalLight
                position={[4, 2, 3]}
                color={0xffea00}
                intensity={0.8}
            />
            <spotLight intensity={50} position={[4, 2, 3]}/>

            {/* <<-- MODEL -->> */}
            <Suspense fallback={null}>
                <WindModel/>
            </Suspense>
        </Canvas>

        {/* <======   BREATHING BUBBLES  ======> */}
        <Animated.View style={
            [bubbles.shape, 
            animatedStyles,
            {
                width: screenWidth * 1.15, 
                height: screenWidth * 1.15, 
                borderRadius: (screenWidth * 1.15) / 2,
                bottom: -screenWidth * 0.5
            }]
        } pointerEvents="none">
        </Animated.View>

        {/* <======   TEXT ON BREATHING BUBBLES  ======> */}
        <View style={[bubbles.textContainer, { bottom: screenWidth * 0.2 }]} pointerEvents="none">
            <AppText style={bubbles.text}> 
                {phaseText}
            </AppText>
        </View>

        {/* <======   EXIT BUTTONS  ======> */}
        <Pressable style={styles.exit} onTouchStart={(e) => e.stopPropagation()} onPress={(e)=>{
            e.stopPropagation()
            if (phase === 'idle'){
                onBack()
            }
            if (phase === 'done'){
                setTimeout(() => {onFinish()}, 1500)
            }
            if (phase === 'inhale' || phase === 'hold' || phase === 'exhale'){
                Alert.alert(
                    'Ready to move on?',
                    "You're still in the middle of a breath, and it's completely okay to skip whenever you're ready.",
                    [{ text: 'Stay a little longer', style: 'cancel' },
                    { text: 'Move on', onPress: onBack }]
                );
            }
        }}>
            <AppText style={styles.exitIcon}> &gt; </AppText>
        </Pressable>


    </View>
    );
}

// Stylesheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  img: {
    width: '100%',
    height: '100%',
  },
  wind: {
    zIndex: 1,
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: '100%',
  },
  waterbg: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: '100%',
  },
  exit: {
    width: 30,
    height: 30,
    backgroundColor: '#FFFFFF',
    borderRadius: 50,
    borderColor: '#C1DBD7',
    borderWidth: 6,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    zIndex: 3,
    top: 65,
    right: 40
    
  },
  exitIcon: {
    textAlign: 'center',
    marginTop: -3,
  }
});

const bubbles = StyleSheet.create({
    shape: {
        backgroundColor: '#87B9B5',
        position: 'absolute',
        alignSelf: 'center'
    },
    textContainer: {
        position: 'absolute',
        zIndex: 2,
        justifyContent: 'center',
        alignItems: 'center'
    },
    text: {
        color: '#FFFFFF',
        fontSize: 20,
        textAlign: 'center',
        justifyContent: 'center',
        alignItems: 'center'
    }
})
