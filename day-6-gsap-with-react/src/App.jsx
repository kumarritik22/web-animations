import { gsap } from "gsap";
import { useRef } from 'react';
import { useGSAP } from "@gsap/react";

const App = () => {

  const boxRef = useRef([]);
  const containerRef = useRef(null);

  const { contextSafe } = useGSAP(() => {
    gsap.to(boxRef.current, {
      x: 700,
      duration: 1,
      delay: 0.5,
      stagger: 0.2,
    });
  }, {
    scope: containerRef.current,
    dependencies: [],
    revertOnUpdate: true,
  });

  return (
    <div ref={containerRef}>
      <div ref={(el) => boxRef.current.push(el)} className="box"></div>
      <div ref={(el) => boxRef.current.push(el)} className="box"></div>
      <div ref={(el) => boxRef.current.push(el)} className="box"></div>
    </div>
  )
}

export default App
