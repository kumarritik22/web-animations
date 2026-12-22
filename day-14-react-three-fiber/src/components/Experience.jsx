import React from 'react'

const Experience = () => {
  return (
    <>
        <group position={[ 0, 1, 0 ]}>
            <mesh position={[ -2, 0, 0 ]}>
                <boxGeometry />
                <meshBasicMaterial color={"red"} />
            </mesh>

            <mesh position={[ 2, 0, 0 ]}>
                <boxGeometry />
                <meshBasicMaterial color={"skyblue"} />
            </mesh>
        </group>
    </>
  )
}

export default Experience
