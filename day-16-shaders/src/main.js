import "./style.css";
import * as THREE from "three";
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { gsap } from "gsap";

const size = {
  width: window.innerWidth,
  height: window.innerHeight
};

// Creating scene
const scene = new THREE.Scene();

// Timer
const timer = new THREE.Timer();

// Texture Loader
const textureLoader = new THREE.TextureLoader();

const texture = textureLoader.load(
  "./jatayu.png",
  () => { console.log("Texture loaded") },
  () => { console.log("Texture is loading") },
  () => { console.log("Error appeared while loading texture") },
);

const texture2 = textureLoader.load("./jatayu1.png");

// RGBE Loader
// const envMap = new HDRLoader();

// envMap.load("./envMap.hdr", 
//   (envMap) => {
//     envMap.mapping = THREE.EquirectangularReflectionMapping;

//     // scene.background = envMap;
//     scene.environment = envMap;
//   }
// );

// Camera
const camera = new THREE.PerspectiveCamera(
  75,
  size.width / size.height,
  0.01,
  100
);

camera.position.z = 5;

// Lights
// const ambientLight = new THREE.AmbientLight("rgb(255, 255, 255)", 2);

// scene.add(ambientLight);

// const directionalLight = new THREE.DirectionalLight("#ffffff", 3);

// directionalLight.position.set(-1, 1, -2);

// scene.add(directionalLight);

// const directionalLightHelper = new THREE.DirectionalLightHelper(directionalLight);

// scene.add(directionalLightHelper);

// const pointLight = new THREE.PointLight("#ffffff", 5, 2, 1);

// pointLight.position.set(0, 2, 0);

// scene.add(pointLight);

// const pointLightHelper = new THREE.PointLightHelper(pointLight);

// scene.add(pointLightHelper);

// Creating mesh(3d object)
const geometry = new THREE.PlaneGeometry(1, 1, 32, 32);
const material = new THREE.ShaderMaterial({ 
  vertexShader: `

    uniform float uTime;
    varying vec2 vUv;

    void main() {
      vec3 pos = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);

      vUv = uv;
    }
  `,
  fragmentShader: `

    varying vec2 vUv;
    uniform sampler2D uTexA;
    uniform sampler2D uTexB;
    uniform float uProgress;

    void main() {

      vec2 uv = vUv;

      vec2 dir = normalize(vec2(0.0, 1.0));

      float ripple = sin(uProgress * 3.14) * 0.05;

      float gradient = dot(uv - 0.5, dir) + 0.5;

      float edge = 0.15;

      float sweep = uProgress * (1.0 + edge * 2.0) - edge;

      float mixer = smoothstep(gradient - edge, gradient + edge, sweep);

      vec2 uvA = uv - dir * ripple;
      vec2 uvB = uv + dir * ripple;

      vec4 colorA = texture2D(uTexA, uvA);
      vec4 colorB = texture2D(uTexB, uvB);

      vec4 finalColor = mix(colorA, colorB, mixer);

      gl_FragColor = finalColor;
    }
  `,
  uniforms: {
    uTime: { value: 0 },
    uTexA: { value: texture },
    uTexB: { value: texture2 },
    uProgress: { value: 0.0 },
  },
  
  side: THREE.DoubleSide,
});

const cube = new THREE.Mesh(geometry, material);

// Raycaster
const raycaster = new THREE.Raycaster();

const mouse = new THREE.Vector2();

window.addEventListener("mousemove", (e) => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = - ((e.clientY / window.innerHeight) * 2 - 1);

  // console.log(mouse.x, mouse.y);
});

scene.add(cube);

window.addEventListener("click", () => {
  raycaster.setFromCamera(mouse, camera);

  const intersect = raycaster.intersectObject(cube);

  if (intersect.length > 0) {
    gsap.to(material.uniforms.uProgress, {
      value: 1.0,
      duration: 1.6,
      ease: "power3.out",
    });
  }
});


// Canvas (Parda)
const canvas = document.querySelector("canvas");

// Renderer (Projector)
const renderer = new THREE.WebGLRenderer({ canvas });

const controls = new OrbitControls( camera, renderer.domElement );

controls.enableDamping = true;

renderer.setSize(size.width, size.height);

window.addEventListener("resize", () => {
  size.width = window.innerWidth,
  size.height = window.innerHeight,

  camera.aspect = size.width / size.height;
  camera.updateProjectionMatrix();

  renderer.setSize(size.width, size.height);
});

const animate = () => {
  requestAnimationFrame(animate);

  timer.update();

  const elapsedTime = timer.getElapsed();

  // cube.rotation.y = elapsedTime;

  // if (mixer) {
  //   mixer.update(elapsedTime * 0.01);
  // }

  cube.material.uniforms.uTime.value = elapsedTime;

  controls.update();

  renderer.render(scene, camera);
};

animate();
