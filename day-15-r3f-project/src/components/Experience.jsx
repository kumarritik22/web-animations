import FanGroup from "./FanGroup.jsx";
import { OrbitControls } from "@react-three/drei";

const Experience = () => {

  return (
    <>
      <ambientLight intensity={2} color={"#ffffff"} />
      <FanGroup />
      <OrbitControls />
    </>
  )
}

export default Experience;
