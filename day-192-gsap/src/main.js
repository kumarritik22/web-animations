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