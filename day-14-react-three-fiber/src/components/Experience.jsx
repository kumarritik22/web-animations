import { Instance, Instances, useTexture } from '@react-three/drei';

const Experience = () => {

    const { matcap } = useTexture(
        {
            matcap: "./matcap.png"
        }
    );

  return (
    <>
        <Instances>
            <icosahedronGeometry args={[0.2, 0]} />
            <meshMatcapMaterial matcap={matcap} />
            { Array.from({ length: 5000 }).map((_, id) => {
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
