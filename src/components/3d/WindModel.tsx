import {useGLTF} from '@react-three/drei/native';
import WindChime from '../../../assets/models/wind-chime.glb';
import {useFrame} from '@react-three/fiber/native';
import * as THREE from 'three/build/three.cjs';
import {useLayoutEffect, useRef} from 'react';
import {onPointerDown} from 'react-native';

export default function WindModel() {
    const {scene} = useGLTF(WindChime);
    const box = new THREE.Box3().setFromObject(scene);
    const physicsRef = useRef({angle: 0, velocity: 0});
    const groupRef = useRef<THREE.Group>(null);

    function onPointerOver(event) {
        physicsRef.current.velocity = 0.6;
    };

    const damping = 0.2;
    const stiffness = 0.4;

    useFrame((state, delta) => {
        let acceleration = -stiffness * physicsRef.current.angle - damping * physicsRef.current.velocity; // F = -kx - cv | m = 1
        physicsRef.current.velocity += acceleration * delta;
        physicsRef.current.angle = physicsRef.current.angle + (physicsRef.current.velocity * delta);
        groupRef.current.rotation.y = physicsRef.current.angle
    });

    // Debug
    console.log('WindGLB loaded:', scene.children.length);
    console.log('WindGLB Size:', box.getSize(new THREE.Vector3()));
    console.log('WindGLB Center:', box.getCenter(new THREE.Vector3()));

    // https://threejs.org/docs/#Object3D.traverse
    useLayoutEffect(() => { 
        scene.traverse((child) => {
            if (child.isMesh){
                child.material.transmission = 0;
                child.material.needsUpdate = true;
                child.material.roughness = 0.08;
            };
        });
    }, [scene]);
    
    return (
        <group dispose={null} rotation={[0,0,0]} ref={groupRef} onPointerDown={onPointerOver}> {/* The middle value is the value to be change */}
            <primitive object={scene} position={[0.28, -2.3, 0.4]} scale={0.021}/> {/* The first value is the value to be change */}
        </group>
    );
}
