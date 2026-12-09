import { gsap } from "gsap";
import "./style.css";

gsap.fromTo(
  ".box",
  {
    x: 0
  },
  {
    delay: 0.5,
    x: 900,
    y: 300,
    duration: 1
  }
);