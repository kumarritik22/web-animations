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

gsap.fromTo(
  ".box",
  {
    x: 0
  },
  {
    x: 500,
    y: 300,
    durations: 2,
    delay: 0.5
  }
);