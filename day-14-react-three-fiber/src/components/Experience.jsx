import { useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

const Experience = () => {

    const cubeRef = useRef(null);

    useFrame((state, delta) => {
        cubeRef.current.rotation.y += delta;
    });

    const { texture, texture2 } = useTexture(
        {
            texture: "./favicon.svg",
            texture2: "./src/assets/hero.png"
        }
    );

  return (
    <>
        <mesh ref={cubeRef}>
            <boxGeometry />
            <meshBasicMaterial map={texture2} />
        </mesh>
    </>
  )
}

export default Experience
