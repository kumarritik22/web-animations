import { useMemo } from "react";
import * as THREE from "three";
import { useTexture } from "@react-three/drei";

const ImagePlane = ({ url, position, rotation, plainWidth, planeHeight }) => {

    const texture = useTexture(url);

    const geometry = useMemo(() => {
        const geo = new THREE.PlaneGeometry(plainWidth, planeHeight);
        geo.translate(0, planeHeight / 2, 0);
        return geo;
    }, [plainWidth, planeHeight]);

  return (
    <mesh position={position} rotation={rotation} geometry={geometry} >
        <meshStandardMaterial map={texture} side={THREE.DoubleSide} />
    </mesh>
  )
}

export default ImagePlane;
