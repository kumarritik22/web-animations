import { Environment, useGLTF, useTexture } from '@react-three/drei';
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

    const handleClick = () => {
        cubeRef.current.material.color.set("skyblue");
    }

  return (
    <>
        <mesh onClick={handleClick} ref={cubeRef}>
            <boxGeometry />
            <meshStandardMaterial color={"red"} roughness={0.01} metalness={1} />
        </mesh>

        <Environment files={"./envMap.hdr"} />
    </>
  )
}

export default Experience;
