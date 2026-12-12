import './style.css';
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

const split = new SplitText(".title h1", { type: "chars" });

gsap.from(split.chars, {
  yPercent: 100,
  opacity: 0,
  duration: 1.2,
  ease: "expo.out",
  stagger: {
    each: 0.09,
    from: "start",
  },
});