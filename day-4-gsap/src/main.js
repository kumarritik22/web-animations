import { gsap } from "gsap";
import "./style.css";

const tl = gsap.timeline();

tl.to(".box1", {
    x: 600,
    duration: 1,
    ease: "power4.out",
    delay: 0.5
}).to(".box2", {
    x: 600,
    duration: 1,
    ease: "power4.out"
}).to(".box3", {
    x: 600,
    duration: 1,
    ease: "power4.out"
}).to(".box4", {
    x: 600,
    duration: 1.5,
    ease: "power4.out"
}).to(".box5", {
    x: 600,
    duration: 1,
    ease: "power4.out"
});