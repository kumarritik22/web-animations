import { gsap } from "gsap";
import "./style.css";

gsap.to(".box", {
  x: 500,
  duration: 1.5,
  delay: 0.5,
  ease: "power2.inOut",

  onStart: () => {
    console.log("The animation has started!");
  },

  onComplete: () => {
    console.log("The animation has completed!");
  },

  onUpdate: () => {
    console.log("Frames");
  }
});