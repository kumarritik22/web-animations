import React from 'react'

const Experience = () => {
  return (
    <>
        <mesh>
            {/* <boxGeometry args={[3, 3, 3]} /> */}
            <torusGeometry args={[ 10, 3, 16, 100 ]} />
            <meshBasicMaterial color={"red"} />
        </mesh>  
    </>
  )
}

export default Experience
