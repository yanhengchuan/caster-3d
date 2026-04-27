import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.160/examples/jsm/controls/OrbitControls.js';

let scene, camera, renderer, controls;
let billets = [];

init();
animate();

function init() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x111111);

  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(20, 20, 40);

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  controls = new OrbitControls(camera, renderer.domElement);

  const light = new THREE.DirectionalLight(0xffffff, 1);
  light.position.set(10, 20, 10);
  scene.add(light);

  scene.add(new THREE.AmbientLight(0x404040));

  createCaster();
}

function createCaster() {
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x00ffcc });
  const hotMat = new THREE.MeshStandardMaterial({ color: 0xff5500, emissive: 0xff2200 });

  createStrand(-2, steelMat, hotMat);
  createStrand(2, steelMat, hotMat);
}

function createStrand(offsetX, steelMat, hotMat) {
  const group = new THREE.Group();

  const mold = new THREE.Mesh(new THREE.BoxGeometry(1, 5, 1), steelMat);
  mold.position.set(offsetX, 5, 0);
  group.add(mold);

  const radius = 10;
  const segments = 20;

  for (let i = 0; i < segments; i++) {
    const angle = (Math.PI / 2) * (i / segments);

    const x = offsetX;
    const y = radius * Math.cos(angle);
    const z = radius * Math.sin(angle);

    const billet = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.8, 1.5),
      hotMat.clone()
    );

    billet.position.set(x, y, z);
    billet.rotation.x = angle;

    billets.push(billet);
    group.add(billet);
  }

  scene.add(group);
}

function animate() {
  requestAnimationFrame(animate);

  billets.forEach((b) => {
    b.position.z += 0.05;
    if (b.position.z > 20) b.position.z = 0;
  });

  controls.update();
  renderer.render(scene, camera);
}
