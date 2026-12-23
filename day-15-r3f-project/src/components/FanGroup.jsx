import { useControls } from "leva";

const FanGroup = () => {

  const { numPlanes, spreadAngle, plainWidth, plainHeight, positionY } = useControls("Book Fan Controls", {
    numPlanes: {
      value: 6, 
      min: 2, 
      max: 40,
      step: 1,
      label: "No. of Planes"
    },
    spreadAngle: {
      value: 120,
      min: 20,
      max: 320,
      step: 1,
      label: "Spread Angle"
    },
    plainWidth: {
      value: 2.5,
      min: 0.4,
      max: 6,
      step: 0.05,
      label: "Plane Width"
    },
    plainHeight: {
      value: 2.5,
      min: 0.4,
      max: 8,
      step: 0.05,
      label: "Plane Height"
    },
    positionY: {
      value: -1.5,
      min: -6,
      max: 6,
      step: 0.05,
      label: "Y Position"
    },
  });

  return (
    <div></div>
  )
}

export default FanGroup
