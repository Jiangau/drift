
import { useRef } from 'react'
import * as THREE from 'three/build/three.cjs';
import WaterBackground from '../assets/images/water-bg.png';
import {useLoader} from '@react-three/fiber';
//import {useWindowDimensions} from 'react-native';
import { useThree } from '@react-three/fiber'

export default function Ripples(){
    // Plane Image
    const waterbg = useLoader(THREE.TextureLoader, WaterBackground);
    const viewport = useThree((state) => state.viewport);
    const meshRef = useRef(waterbg);

    //Ripples
    const meshRef = useRef(null);
    
    return(
        <mesh>
            {/*https://github.com/mrdoob/three.js/blob/master/src/geometries/PlaneGeometry.js*/}
            {/* Plane Geometry here is basically like skeleton*/}
            <planeGeometry args={[viewport.width, viewport.height, 64, 64]}/> 
            <meshStandardMaterial map={waterbg}/>

            <mesh ref={meshRef}>
            
            </mesh>

        </mesh>
    )
}
