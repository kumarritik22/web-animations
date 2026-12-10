import { gsap } from "gsap";
import "./style.css";

gsap.to(".box", {
  duration: 2.5,
  ease: "back.inOut(1.7)",
  x: 700
});