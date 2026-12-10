import { gsap } from "gsap";
import "./style.css";

gsap.set(".box", {
  x: -300
});

gsap.to(".box", {
  x: 1400,
  duration: 1.5,
  delay: 0.5,
  ease: "power2.inOut",
  repeat: -1
});