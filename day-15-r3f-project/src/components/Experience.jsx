import { useControls } from "leva";
import FanGroup from "./FanGroup.jsx";

const Experience = () => {

  const { x, y } = useControls("Box Position", {
    x: { value: 0, min: -4, max: 4, step: 0.01, label: "X - Position" },
    y: { value: 0, min: -4, max: 4, step: 0.01, label: "Y - Position" },
  });

  return (
    <>
      <FanGroup />
    </>
  )
}

export default Experience;
