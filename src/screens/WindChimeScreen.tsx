// Typical library
import {useWindowDimensions,Animated, View, Text, StyleSheet, Image} from 'react-native';
import {withTiming} from 'react-native-reanimated';
import {StatusBar} from 'expo-status-bar';
import {Suspense, useState} from 'react';
import {Canvas} from '@react-three/fiber/native';
import * as THREE from 'three/build/three.cjs';

// src
import WindModel from '../../src/components/3d/WindModel';


// Main Application Dev
export default function WindChimeScreen() {

    const [phase, setPhase] = useState('idle', 'hold', 'exhale'); //  what about make a whole another phrase for inhale and hold and exhale? that is tailored just for Drift? Maybe.

    const { width: screenWidth } = useWindowDimensions();

    return (
    <View style={styles.container}> 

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
