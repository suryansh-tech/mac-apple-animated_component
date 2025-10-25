import { useGLTF, Environment, useScroll, useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber';
import React from 'react'
import * as THREE from 'three';

const Mac = () => {
  
   //loading modle and texture
   let model = useGLTF("./mac.glb");
   let text = useTexture("./red.jpg");

   // getting all the meshses from the modle
   let allMesh = {};
   model.scene.traverse((e) => {
    allMesh[e.name] = e;
   })

   // rotationg the screen mesh in radions
   allMesh.screen.rotation.x = THREE.MathUtils.degToRad(180);
   allMesh.matte.material.map = text;
   //color shai se pura dekhme ke liye emmisive
   allMesh.matte.material.emissiveIntensity = 0;
   allMesh.matte.material.metalness = 0;
   allMesh.matte.material.roughness = 1;

   // scrollComntrols ->  how far the user has scrolled down the page data.offset -> 0 se 1 jati o top pr
   let data = useScroll();

   useFrame((state, delta) => {
    allMesh.screen.rotation.x = THREE.MathUtils.degToRad(180 - data.offset * 90); // jaise jaise hum scroll karegya wese wese value o se 1 hogi and 90 ke multiply se 90 ke pass jauegy nad screen 90 deg kadhi ho kaygei
   })


  return (
    <>
      <group 
        position={[0,-12,0]}>
        <primitive object={model.scene} />
      </group>
      <Environment preset="warehouse" />
    </>
  )
}

export default Mac
