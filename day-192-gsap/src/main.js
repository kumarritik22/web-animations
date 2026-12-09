import { gsap } from "gsap";
import "./style.css";

const obj = {
  a: 0
};

gsap.to(obj, {
  a: 100,
  onUpdate: () => {
    console.log(obj.a);
  }
});

// On day-192, we started learning web Animations, in which we will learn GSAP, Three.js, Shaders etc to create creative websites and to make websites more engaging. So today was the first class of animations. In which we learnt about 