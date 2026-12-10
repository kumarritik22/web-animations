import { gsap } from "gsap";
import "./style.css";

gsap.to(".box", {
  duration: 2.5,
  ease: "elastic.inOut(1,0.3)",
  x: 700
});