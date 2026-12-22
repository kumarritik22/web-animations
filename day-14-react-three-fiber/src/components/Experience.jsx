import { Environment, Instance, Instances, useGLTF, useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

const Experience = () => {

    const cubeRef = useRef(null);

    useFrame((state, delta) => {
        // cubeRef.current.rotation.y += delta;
    });

    const { texture, texture2, matcap } = useTexture(
        {
            matcap: "./matcap.png",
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
        <Instances>
            <boxGeometry />
            <meshMatcapMaterial matcap={matcap} />
            { Array.from({ length: 300 }).map((_, id) => {
                return (
                    <Instance 
                        key={id}
                        position={[ 
                            Math.random() * 50 - 25,
                            Math.random() * 10 - 5, 
                            Math.random() * 50 - 25 
                        ]}
                        scale={Math.random() + 0.25}
                    />
                )
            })}
        </Instances>
    </>
  )
}

export default Experience;
