// Typical library
import {View, Text, StyleSheet, Image} from 'react-native';
import {StatusBar} from 'expo-status-bar';
import {Suspense} from 'react';
import {Canvas} from '@react-three/fiber/native';
import * as THREE from 'three/build/three.cjs';
import AppText from '../../src/components/AppText.tsx';

// Lighting
import {OrbitControls} from '@react-three/drei/native';

// src
import WaterBackground from '../../assets/images/water-bg.png';
import CoreModel from '../../src/components/3d/CoreModel';
import Ripples from '../../src/components/3d/WaterRipples';

// Main Application Dev
export default function CoreScreen() {
  const reminder = [
    'Stay hydrated',
    'You are doing great',
    'Flowers are blooming',
    'Your calm shines bright',
    'Good things are growing',
    'You deserve gentle joy',
  ];


  function poeticDay(){
    const hour = new Date().getHours()

    if (hour >= 21 || hour < 5){
      return 'The water is still; let the day rest.';
    }
    if (hour >= 18 && hour < 21){
      return 'Dusk settles softly over the garden.';
    }
    if (hour >= 12 && hour < 18){
      return 'Warm sunlight lingers on quiet clay.';
    } 
    return 'A gentle morning breeze drifts through.';
  }

  return (
    <View style={styles.container}> 
      <AppText> {poeticDay()} </AppText>
      <AppText> {reminder[new Date().getHours() % reminder.length]}</AppText>

      <Image source={WaterBackground} style={styles.img}/>

      {/* <======   WATER BACKGROUND RIPPLES  ======> 
      <Canvas gl={{alpha: true, antialias:false}} style={styles.waterbg} wireframe={true}>
        {/* lighting 
        <ambientLight color={0xfcfcfc} intensity={1.5} />
        <spotLight intensity={50} position={[4, 2, 3]}/>
        {/* <<-- MODEL -->> 
        <Suspense fallback={null}>
          <Ripples/>
        </Suspense>
      </Canvas>*/}

      {/* <======   INNER CORE 3D  ======> */}
      
      <Canvas style={styles.core} gl={{alpha: true, antialias:false}}>
        {/* lighting */}
        <ambientLight color={0xfcfcfc} intensity={2} />
        <directionalLight
          position={[4, 2, 3]}
          color={0xffea00}
          intensity={0.8}
        />
        <spotLight intensity={50} position={[4, 2, 3]}/>
        <OrbitControls enableZoom={false} enablePan={false} enableDamping />

        {/* <<-- MODEL -->> */}
        <Suspense fallback={null}>
          <CoreModel/>
        </Suspense>

      </Canvas>


      <StatusBar style='auto' />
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
  core: {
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
