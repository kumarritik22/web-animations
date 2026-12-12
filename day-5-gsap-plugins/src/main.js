import './style.css';
import { gsap } from "gsap";
    
import { Draggable } from "gsap/Draggable";
import { Flip } from "gsap/Flip";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(Draggable,Flip,InertiaPlugin,ScrollTrigger,SplitText);

const planImg = document.querySelector(".plan");
const disciplineImg = document.querySelector(".discipline");

planImg.addEventListener("click", () => {
  const state = Flip.getState(planImg);
  const state2 = Flip.getState(disciplineImg);

  document.querySelector(".imageShow").appendChild(planImg);
  document.querySelector(".imageGallery").appendChild(disciplineImg);

  Flip.from(state, {
    duration: 1.3,
    ease: "power3.inOut",
  });

  Flip.from(state2, {
    duration: 1.3,
    ease: "power3.inOut",
  });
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