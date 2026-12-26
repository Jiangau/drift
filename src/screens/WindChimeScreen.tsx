// Typical library
import {View, Text, StyleSheet, Image} from 'react-native';
import {StatusBar} from 'expo-status-bar';
import {Suspense} from 'react';
import {Canvas} from '@react-three/fiber/native';
import * as THREE from 'three/build/three.cjs';

// src
import WindModel from '../../src/components/3d/WindModel';

// Main Application Dev
export default function CoreScreen() {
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
