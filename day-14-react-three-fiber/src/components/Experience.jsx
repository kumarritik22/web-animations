import { useFrame, useLoader } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from "three";

const Experience = () => {

    const cubeRef = useRef(null);

    useFrame((state, delta) => {
        cubeRef.current.rotation.y += delta;
    });

    const texture = useLoader(THREE.TextureLoader, "https://images.unsplash.com/photo-1764462752458-3d07cfc92fb0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D");

  return (
    <>
        <mesh ref={cubeRef}>
            <boxGeometry />
            <meshBasicMaterial map={texture} />
        </mesh>
    </>
  )
}

export default Experience
