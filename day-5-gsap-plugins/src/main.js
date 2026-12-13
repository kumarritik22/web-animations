import './style.css';
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(Flip);

const imageGallery = document.querySelector(".imageGallery");

const imageShow = document.querySelector(".imageShow");

imageGallery.addEventListener("click", (event) => {
  const clickedImage = event.target.closest("img");

  if (!clickedImage || !imageGallery.contains(clickedImage)) return;

  const currentImage = imageShow.querySelector("img");

  if (!currentImage) return;

  const state = Flip.getState([clickedImage, currentImage]);

  imageShow.appendChild(clickedImage);
  imageGallery.appendChild(currentImage);

  Flip.from(state, {
    duration: 1.3,
    ease: "power3.inOut",
    absolute: true,
    scale: true,
  });
});