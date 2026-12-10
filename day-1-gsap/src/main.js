import { gsap } from "gsap";
import "./style.css";

gsap.to(".box", {
  duration: 2.5,
  ease: "bounce.inOut",
  x: 700
});