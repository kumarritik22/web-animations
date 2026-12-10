import { gsap } from "gsap";
import "./style.css";

gsap.to(".box", {
  x: 500,
  duration: 1,
  delay: 0.5,
  ease: "power2.out",
  stagger: {
    each: 0.1,
    from: "center"
  }
});