import { gsap } from "gsap";
import { useRef } from 'react';
import { useGSAP } from "@gsap/react";
import AnimateOnX from "./components/AnimateOnX.jsx";

const App = () => {

  const boxRef = useRef(null);
  const containerRef = useRef(null);

  const { contextSafe } = useGSAP(() => {
    gsap.to(boxRef.current, {
      x: 700,
      duration: 1,
      delay: 0.5,
    });
  }, {
    scope: containerRef.current,
    dependencies: [],
    revertOnUpdate: true,
  });

  return (
    <div ref={containerRef}>
      <div ref={boxRef} className="box"></div>
      <AnimateOnX>
        <div className="box2"></div>
      </AnimateOnX>

      <AnimateOnX>
        <div className="box3"></div>
      </AnimateOnX>
    </div>
  )
}

export default App
