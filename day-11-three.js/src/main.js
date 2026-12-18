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
