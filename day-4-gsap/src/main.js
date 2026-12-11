import { gsap } from "gsap";
import "./style.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

gsap.to(".box1", {
    x: 800,
    ease: "power4.out",
    scrollTrigger: {
        trigger: ".page2",
        start: "top top",
        end: "top -30%",
        scrub: true,
        pin: true,
        onEnter: () => {},
        onLeave: () => {},
        onUpdate: () => {},
        onEnterBack: () => {},
        onLeaveBack: () => {},
    }
});