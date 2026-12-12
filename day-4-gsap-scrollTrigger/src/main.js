import { gsap } from "gsap";
import "./style.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

gsap.set(".imageDiv", {
    scale: 0.3,
});

const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".page2",
        start: "top top",
        end: "top -100%",
        scrub: 1,
        pin: true,
    },
});

tl.to(".imageDiv", {
    scale: 1,
    ease: "power3.out",
    duration: 1,
})
    .to(
        ".titleGroup",
        {
            ease: "power3.out",
            gap: "3.5rem",
            duration: 1,
        }, 
        "<"
    )
    .to(
        ".tagline",
        {  
            opacity: 1,
            y: 0,
            ease: "power2.out",
            duration: 0.4
        },
        "=-0.25"
    );