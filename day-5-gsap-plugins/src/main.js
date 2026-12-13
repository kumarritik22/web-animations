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

function swapImages() {
  const state = Flip.getState([planImg, disciplineImg]);

  document.querySelector(".imageShow").appendChild(planImg);
  document.querySelector(".imageGallery").appendChild(disciplineImg);

  Flip.from(state, {
    duration: 1.3,
    ease: "power3.inOut",
    absolute: true,
    scale: true,
  });
};

planImg.addEventListener("click", swapImages);
disciplineImg.addEventListener("click", swapImages);