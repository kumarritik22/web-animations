import './style.css';
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(SplitText, ScrollTrigger, Draggable);

Draggable.create(".box", {
  bounds: "#app",
  type: "x, y",
  edgeResistance: 1,
});

// const split = new SplitText(".title h1", { 
//   type: "chars, words, lines",
//   wordsClass: "titleWord",
//   charsClass: "titleChars",
// });

// gsap.from(split.chars, {
//   yPercent: 100,
//   opacity: 0,
//   duration: 1.2,
//   ease: "expo.out",
//   stagger: {
//     each: 0.05,
//     from: "start",
//   },
// });