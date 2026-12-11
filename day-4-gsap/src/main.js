import { gsap } from "gsap";
import "./style.css";

const play = document.querySelector(".play");
const pause = document.querySelector(".pause");
const restart = document.querySelector(".restart");
const reverse = document.querySelector(".reverse");
const seek = document.querySelector(".seek");

const tl = gsap.timeline({ paused: true });

tl.to(".box1", {
    x: 600,
    duration: 1.2,
    ease: "power4.out",
    delay: 0.5
}).to(".box2", {
    x: 600,
    duration: 1.5,
    ease: "power4.out"
})
.addLabel("Ramayan")
.to(".box3", {
    x: 600,
    duration: 1.3,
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

play.addEventListener("click", () => {
    tl.play();
});

pause.addEventListener("click", () => {
    tl.pause();
});

restart.addEventListener("click", () => {
    tl.restart();
});

reverse.addEventListener("click", () => {
    tl.reverse();
});

seek.addEventListener("click", () => {
    tl.seek("Ramayan");
});