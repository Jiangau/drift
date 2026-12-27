// Typical library
import {Pressable, useWindowDimensions, Animated, View, Text, StyleSheet, Image, setTimeout} from 'react-native';
import {withTiming, useShareValue, useAnimatedStyle} from 'react-native-reanimated';
import {StatusBar} from 'expo-status-bar';
import {useState, useEffect, Suspense} from 'react';
import {Canvas} from '@react-three/fiber/native';
import * as THREE from 'three/build/three.cjs';

// src
import WindModel from '../../src/components/3d/WindModel';


// Main Application Dev
export default function WindChimeScreen() {
    //useState(...) takes only one arg
    //useState<...>(...) takes more than one arg and seperated it with | this sign and at the end is the default setting

    const [phase, setPhase] = useState<'idle' | 'inhale' | 'hold' | 'exhale'>('idle'); //  what about make a whole another phrase for inhale and hold and exhale? that is tailored just for Drift? Maybe.
    const { width: screenWidth } = useWindowDimensions();
    const bubbleScale = useShareValue(100);
    const [count, setCount] = useState(0); // cannot call useState inside a useEffect

    const animatedStyle = useAnimatedStyle(() => {
        'worklet';
        return { width: sv.get() * 100 };
    });
    
    // never put useEffect inside an if block or any block
    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>; // timer will hold whatever setTimeout gives back

        if (phase === 'idle') return;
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
                    setPhase('idle');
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
    


    



    return (

    <View style={styles.container}> 

        {/* <======   WIND CHIME 3D  ======> */}
        <Pressable onPress={() => setPhase('inhale')}>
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
        </Pressable>

        {/* <======   BREATHING BUBBLES  ======> */}
        <Animated.View style={
            [bubbles.shape, 
            {
                width: screenWidth * 1.15, 
                height: screenWidth * 1.15, 
                borderRadius: (screenWidth * 1.15) / 2,
                bottom: -screenWidth * 0.5
            }]
        }>
        </Animated.View>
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
  }
});

const bubbles = StyleSheet.create({
    shape: {
        
        backgroundColor: '#87B9B5',
        position: 'absolute',
        
        alignSelf: 'center'
    }
})
