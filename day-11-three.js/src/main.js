import "./style.css";
import * as THREE from "three";

// Creating scene in three.js
const scene = new THREE.Scene();

// Creating camera in three.js
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.01,
  100
);

camera.position.z = 5;

// Creating mesh(3d object) in three.js
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0xff3300 });

const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

// Canvas (Parda)
const canvas = document.querySelector("canvas");

// Renderer (Projector)
const renderer = new THREE.WebGLRenderer({ canvas });

renderer.setSize(window.innerWidth, window.innerHeight);

const animate = () => {
  cube.rotation.y += 0.05;
  
  renderer.render(scene, camera);

  requestAnimationFrame(animate);
};

animate();
