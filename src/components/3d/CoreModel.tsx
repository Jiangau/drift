import {useGLTF} from '@react-three/drei/native';
import InnerCore from '../../../assets/models/core-teal-no-glass.glb';
import * as THREE from 'three/build/three.cjs';
import {useLayoutEffect} from 'react';


export default function CoreModel() {
    const {scene} = useGLTF(InnerCore);
    const box = new THREE.Box3().setFromObject(scene);

    // Debug
    console.log('GLB loaded:', scene.children.length);
    console.log('Box Size:', box.getSize(new THREE.Vector3()));
    console.log('Box Center:', box.getCenter(new THREE.Vector3()));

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
        <group dispose={null} rotation={[-0.2,1.0,0.5]}>
            <primitive object={scene} position={[0.45,-5.13,-4.76]} scale={0.028}/> 
        </group>
    )
}

/*
<Suspense fallback={null}>
          <pointLight position={[10,10,10]}/>

          {/*
          <Suspense fallback={null}>
            <Environment preset="forest"/>
          </Suspense>
          

          <Model/>
        </Suspense> */