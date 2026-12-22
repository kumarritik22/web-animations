import { useGLTF, useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

const Experience = () => {

    const cubeRef = useRef(null);

    useFrame((state, delta) => {
        // cubeRef.current.rotation.y += delta;
    });

    const { texture, texture2 } = useTexture(
        {
            texture: "./favicon.svg",
            texture2: "./src/assets/hero.png"
        }
    );

    const { scene } = useGLTF("./robot.glb");

  return (
    <>
        {/* <mesh ref={cubeRef}>
            <boxGeometry />
            <meshBasicMaterial map={texture2} />
        </mesh> */}

        <ambientLight intensity={3} color={"#ffffff"} />

        <primitive object={scene} position={[ 0, -2, 0 ]} />
    </>
  )
}

export default Experience
