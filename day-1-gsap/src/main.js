import { gsap } from "gsap";
import "./style.css";

gsap.to(".box", {
  duration: 2.5,
  ease: "power2.out",
  x: 700
});