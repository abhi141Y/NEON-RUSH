import * as THREE from 'three';
import './style.css';

// =================================
// 1. SCENE AND CAMERA
// =================================

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x050817);
scene.fog = new THREE.FogExp2(0x10152d, 0.009);

const camera = new THREE.PerspectiveCamera(
  65,
  window.innerWidth / window.innerHeight,
  0.1,
  150
);

camera.position.set(0, 5.5, 11);
camera.lookAt(0, 1, -8);

// =================================
// 2. RENDERER
// =================================

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance'
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(
  Math.min(window.devicePixelRatio, 1.5)
);

renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.3;

document.getElementById('game-container-render')
  .appendChild(renderer.domElement);

// =================================
// 3. LIGHTING
// =================================

scene.add(
  new THREE.HemisphereLight(
    0x829fff,
    0x140b29,
    2
  )
);

const moon = new THREE.DirectionalLight(
  0x8bbcff,
  2
);

moon.position.set(-10, 20, 10);
scene.add(moon);

function createNeonLight(x, z, color) {
  const light = new THREE.PointLight(color, 20, 22);
  light.position.set(x, 4, z);
  scene.add(light);
}

createNeonLight(-5, -15, 0x00dfff);
createNeonLight(5, -30, 0xff00cc);
createNeonLight(-5, -50, 0x0088ff);

// =================================
// 4. GROUND AND ROAD
// =================================

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(200, 200),
  new THREE.MeshStandardMaterial({
    color: 0x11182b,
    roughness: 0.85
  })
);

ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.08;
scene.add(ground);

const road = new THREE.Mesh(
  new THREE.PlaneGeometry(10, 150),
  new THREE.MeshStandardMaterial({
    color: 0x080d1a,
    roughness: 0.28,
    metalness: 0.55
  })
);

road.rotation.x = -Math.PI / 2;
road.position.set(0, 0, -55);
scene.add(road);

// Road edges
function addNeonRoadEdge(x, color) {
  const edge = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.08, 150),
    new THREE.MeshBasicMaterial({ color })
  );

  edge.position.set(x, 0.05, -55);
  scene.add(edge);
}

addNeonRoadEdge(-5, 0x00eaff);
addNeonRoadEdge(5, 0xff00c8);

// =================================
// 5. ROAD MARKINGS
// =================================

const markers = [];

for (let lane = 0; lane < 2; lane++) {
  for (let i = 0; i < 18; i++) {
    const marker = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.025, 2),
      new THREE.MeshBasicMaterial({
        color: 0x5eeaff
      })
    );

    marker.position.set(
      lane === 0 ? -1.67 : 1.67,
      0.025,
      -i * 7
    );

    scene.add(marker);
    markers.push(marker);
  }
}

// =================================
// 6. FUTURISTIC BUILDINGS
// =================================

const buildings = [];
const buildingSigns = [];
const windowLights = [];

const buildingColors = [
  0x15213b,
  0x201b3d,
  0x172b43,
  0x281c3b
];

for (const side of [-1, 1]) {
  for (let i = 0; i < 14; i++) {

    const width = 4 + Math.random() * 3;
    const height = 10 + Math.random() * 19;
    const depth = 5 + Math.random() * 4;

    const x = side * (8 + Math.random() * 5);
    const z = -i * 10;

    const building = new THREE.Mesh(
      new THREE.BoxGeometry(width, height, depth),
      new THREE.MeshStandardMaterial({
        color: buildingColors[i % 4],
        metalness: 0.45,
        roughness: 0.55
      })
    );

    building.position.set(
      x,
      height / 2,
      z
    );

    scene.add(building);
    buildings.push(building);

    // Neon vertical building sign
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, height * 0.55, 0.08),
      new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x00eaff : 0xff00cc
      })
    );

    sign.position.set(
      x + side * (width / 2 + 0.08),
      height * 0.55,
      z
    );

    scene.add(sign);
    buildingSigns.push(sign);

    // Random glowing windows
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 3; col++) {

        if (Math.random() > 0.72) continue;

        const windowMesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.55, 0.65, 0.06),
          new THREE.MeshBasicMaterial({
            color: Math.random() > 0.5
              ? 0x00cfff
              : 0xff45bd
          })
        );

        windowMesh.position.set(
          x + (col - 1) * 0.9,
          1.8 + row * 2,
          z + depth / 2 + 0.04
        );

        scene.add(windowMesh);
        windowLights.push(windowMesh);
      }
    }
  }
}

// =================================
// 7. DISTANT CITY SKYLINE
// =================================

for (let i = 0; i < 35; i++) {

  const height = 8 + Math.random() * 25;

  const skylineBuilding = new THREE.Mesh(
    new THREE.BoxGeometry(6, height, 6),
    new THREE.MeshBasicMaterial({
      color: 0x101b39
    })
  );

  skylineBuilding.position.set(
    (Math.random() - 0.5) * 100,
    height / 2,
    -65 - Math.random() * 55
  );

  scene.add(skylineBuilding);
}

// =================================
// 8. SKY STARS
// =================================

const starPositions = [];

for (let i = 0; i < 500; i++) {
  starPositions.push(
    (Math.random() - 0.5) * 180,
    10 + Math.random() * 55,
    -Math.random() * 130
  );
}

const starGeometry = new THREE.BufferGeometry();

starGeometry.setAttribute(
  'position',
  new THREE.Float32BufferAttribute(starPositions, 3)
);

const stars = new THREE.Points(
  starGeometry,
  new THREE.PointsMaterial({
    color: 0x91caff,
    size: 0.18
  })
);

scene.add(stars);

// =================================
// 9. ROAD TRAFFIC
// =================================

const lanes = [-3.33, 0, 3.33];
const traffic = [];
const textureLoader = new THREE.TextureLoader();

const carLiveries = [
  './assets/cars/BMW M4 BEAST MODE 🔥.jpg',
  './assets/cars/The 1969 Dodge Charger is one of the most legendary muscle cars ever built_.jpg',
  './assets/cars/most powerful .jpg'
].map(path => {
  const texture = textureLoader.load(path);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
});

function createRoadCar(lane, z, liveryIndex) {
  const car = new THREE.Group();

  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: liveryIndex === 1 ? 0x5d0e18 : liveryIndex === 2 ? 0x18233b : 0xdbe4e8,
    metalness: 0.72,
    roughness: 0.22
  });

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 0.48, 3.7),
    bodyMaterial
  );
  body.position.y = 0.48;
  car.add(body);

  const hood = new THREE.Mesh(
    new THREE.BoxGeometry(1.92, 0.16, 1.05),
    bodyMaterial
  );
  hood.position.set(0, 0.78, -1.18);
  hood.rotation.x = -0.08;
  car.add(hood);

  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.62, 0.62, 1.45),
    new THREE.MeshStandardMaterial({
      color: 0x080c14,
      metalness: 0.78,
      roughness: 0.12
    })
  );
  cabin.position.set(0, 0.92, 0.12);
  car.add(cabin);

  const rearWindow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.48, 0.52),
    new THREE.MeshBasicMaterial({
      map: carLiveries[liveryIndex],
      color: 0xbfcfff
    })
  );
  rearWindow.position.set(0, 0.94, 0.86);
  car.add(rearWindow);

  const bumper = new THREE.Mesh(
    new THREE.BoxGeometry(2.12, 0.18, 0.18),
    new THREE.MeshStandardMaterial({ color: 0x05070a, metalness: 0.85 })
  );
  bumper.position.set(0, 0.34, -1.82);
  car.add(bumper);

  for (const side of [-1, 1]) {
    for (const axle of [-1.15, 1.15]) {
      const wheel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.38, 0.38, 0.22, 16),
        new THREE.MeshStandardMaterial({ color: 0x08090b, roughness: 0.62 })
      );
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(side * 1.02, 0.38, axle);
      car.add(wheel);

      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(0.19, 0.19, 0.235, 10),
        new THREE.MeshStandardMaterial({ color: 0x9db1bd, metalness: 0.9, roughness: 0.18 })
      );
      rim.rotation.z = Math.PI / 2;
      rim.position.copy(wheel.position);
      car.add(rim);
    }
  }

  for (const side of [-1, 1]) {
    const headLight = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.12, 0.06),
      new THREE.MeshBasicMaterial({ color: 0x73efff })
    );
    headLight.position.set(side * 0.68, 0.58, -1.88);
    car.add(headLight);
  }

  car.position.set(lanes[lane], 0, z);
  car.rotation.y = Math.PI;
  scene.add(car);

  traffic.push({
    object: car,
    speed: 12 + Math.random() * 5,
    lane,
    isRoadCar: true
  });
}

createRoadCar(0, -28, 0);
createRoadCar(2, -62, 1);
createRoadCar(1, -95, 2);

// =================================
// 10. HUMAN RUNNER CHARACTERS
// =================================

const player = new THREE.Group();

const runnerProfiles = {
  kai: {
    name: 'Kai',
    skin: 0xc98f68,
    hair: 0x17131a,
    jacket: 0x153a64,
    accent: 0x00eaff,
    pants: 0x101827
  },
  maya: {
    name: 'Maya',
    skin: 0x955f43,
    hair: 0x17101c,
    jacket: 0x6a225f,
    accent: 0xff49d7,
    pants: 0x171425
  },
  jaxon: {
    name: 'Jaxon',
    skin: 0xd39a70,
    hair: 0x30251d,
    jacket: 0x1e5147,
    accent: 0x55d6a1,
    pants: 0x182522
  }
};

let selectedCharacter = localStorage.getItem('neonRushCharacter') || 'kai';

const skinMaterial = new THREE.MeshStandardMaterial({ roughness: 0.72 });
const hairMaterial = new THREE.MeshStandardMaterial({ roughness: 0.86 });
const jacketMaterial = new THREE.MeshStandardMaterial({ roughness: 0.48, metalness: 0.08 });
const pantsMaterial = new THREE.MeshStandardMaterial({ roughness: 0.62 });
const shoeMaterial = new THREE.MeshStandardMaterial({ color: 0x090c12, roughness: 0.38 });
const neonMaterial = new THREE.MeshBasicMaterial({ color: 0x00eaff });

const torso = new THREE.Mesh(
  new THREE.CapsuleGeometry(0.36, 0.68, 5, 12),
  jacketMaterial
);
torso.position.y = 1.25;
player.add(torso);

const shirtTrim = new THREE.Mesh(
  new THREE.BoxGeometry(0.06, 0.72, 0.08),
  neonMaterial
);
shirtTrim.position.set(0, 1.25, 0.31);
player.add(shirtTrim);

const neck = new THREE.Mesh(
  new THREE.CylinderGeometry(0.13, 0.15, 0.19, 12),
  skinMaterial
);
neck.position.y = 1.78;
player.add(neck);

const head = new THREE.Mesh(
  new THREE.SphereGeometry(0.34, 24, 18),
  skinMaterial
);
head.position.y = 2.08;
player.add(head);

const nose = new THREE.Mesh(
  new THREE.ConeGeometry(0.055, 0.12, 8),
  skinMaterial
);
nose.rotation.x = Math.PI / 2;
nose.position.set(0, 2.08, 0.31);
player.add(nose);

const hair = new THREE.Mesh(
  new THREE.SphereGeometry(0.345, 24, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
  hairMaterial
);
hair.position.y = 2.16;
player.add(hair);

const runnerArms = [];

for (const side of [-1, 1]) {
  const armPivot = new THREE.Group();
  armPivot.position.set(side * 0.46, 1.52, 0);
  player.add(armPivot);

  const sleeve = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.135, 0.38, 5, 10),
    jacketMaterial
  );
  sleeve.position.y = -0.27;
  armPivot.add(sleeve);

  const forearm = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.115, 0.28, 5, 10),
    skinMaterial
  );
  forearm.position.y = -0.61;
  armPivot.add(forearm);

  const hand = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 12, 10),
    skinMaterial
  );
  hand.position.y = -0.84;
  armPivot.add(hand);

  runnerArms.push(armPivot);
}

const runnerLegs = [];

for (const side of [-1, 1]) {
  const legPivot = new THREE.Group();
  legPivot.position.set(side * 0.19, 0.78, 0);
  player.add(legPivot);

  const leg = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.16, 0.58, 5, 10),
    pantsMaterial
  );
  leg.position.y = -0.36;
  legPivot.add(leg);

  const shoe = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.17, 0.46),
    shoeMaterial
  );
  shoe.position.set(0, -0.74, 0.12);
  legPivot.add(shoe);

  const shoeLight = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.045, 0.04),
    neonMaterial
  );
  shoeLight.position.set(0, -0.71, 0.36);
  legPivot.add(shoeLight);

  runnerLegs.push(legPivot);
}

function applyCharacter(characterId) {
  const profile = runnerProfiles[characterId] || runnerProfiles.kai;
  selectedCharacter = profile === runnerProfiles.kai ? 'kai' :
    profile === runnerProfiles.maya ? 'maya' : 'jaxon';

  skinMaterial.color.setHex(profile.skin);
  hairMaterial.color.setHex(profile.hair);
  jacketMaterial.color.setHex(profile.jacket);
  pantsMaterial.color.setHex(profile.pants);
  neonMaterial.color.setHex(profile.accent);
  localStorage.setItem('neonRushCharacter', selectedCharacter);
}

applyCharacter(selectedCharacter);

player.position.set(0, 0, 4);
scene.add(player);

// =================================
// 11. CHARACTER SELECTION
// =================================

const runnersMenu = document.getElementById('runners-menu');
const characterDetail = document.getElementById('character-detail');
const characterCards = [...document.querySelectorAll('.runner-link')];
const activeRunner = document.getElementById('active-runner');

const detailProfiles = {
  kai: { index: 'RUNNER // 01', name: 'KAI', role: 'STREET RUNNER', speed: 88, agility: 82, control: 78 },
  maya: { index: 'RUNNER // 02', name: 'MAYA', role: 'NIGHT COURIER', speed: 92, agility: 94, control: 84 },
  jaxon: { index: 'RUNNER // 03', name: 'JAXON', role: 'UNDERGROUND ACE', speed: 76, agility: 80, control: 96 }
};

function refreshRunnerCards() {
  characterCards.forEach(card => {
    card.classList.toggle('selected', card.dataset.character === selectedCharacter);
  });
  activeRunner.textContent = runnerProfiles[selectedCharacter].name.toUpperCase();
}

function showOverlay(overlay) {
  document.querySelectorAll('.overlay').forEach(element => element.classList.remove('active'));
  overlay.classList.add('active');

  document.getElementById('game-container-render').classList.add('render-hidden');
}

function openCharacterDetail(characterId) {
  const profile = detailProfiles[characterId];
  const silhouette = document.getElementById('detail-silhouette');

  silhouette.className = `detail-silhouette portrait-${characterId}`;
  document.getElementById('detail-index').textContent = profile.index;
  document.getElementById('detail-name').textContent = profile.name;
  document.getElementById('detail-role').textContent = profile.role;
  document.getElementById('stat-speed').style.width = `${profile.speed}%`;
  document.getElementById('stat-agility').style.width = `${profile.agility}%`;
  document.getElementById('stat-control').style.width = `${profile.control}%`;
  document.getElementById('select-character').querySelector('b').textContent = `SELECT ${profile.name}`;
  document.getElementById('select-character').dataset.character = characterId;

  showOverlay(characterDetail);
}

function setActiveCharacter(characterId) {
  applyCharacter(characterId);
  refreshRunnerCards();
}

characterCards.forEach(card => {
  card.addEventListener('click', () => openCharacterDetail(card.dataset.character));
});

document.getElementById('runners-button').addEventListener('click', () => {
  refreshRunnerCards();
  showOverlay(runnersMenu);
});

document.getElementById('runners-back').addEventListener('click', () => showOverlay(menuElement));
document.getElementById('detail-back').addEventListener('click', () => showOverlay(runnersMenu));

document.getElementById('select-character').addEventListener('click', event => {
  setActiveCharacter(event.currentTarget.dataset.character);
  showOverlay(menuElement);
  playStartSound();
});

refreshRunnerCards();

// =================================
// 12. GAMEPLAY ENTITIES
let currentLane = 1;
let targetX = 0;
let jumpVelocity = 0;
let isJumping = false;
let isSliding = false;
let slideTimer = 0;

const coins = [];
const obstacles = [];
let gameState = 'menu';
let energy = 0;
let distance = 0;
let runSpeed = 20;
let spawnTimer = 0;
let coinTimer = 0;

const scoreElement = document.getElementById('score');
const distanceElement = document.getElementById('distance');
const speedElement = document.getElementById('speed');
const menuElement = document.getElementById('menu');
const gameOverElement = document.getElementById('game-over');
const missionElement = document.getElementById('mission');
const missionProgress = document.getElementById('mission-progress');
const speedLines = document.getElementById('speed-lines');

const savedBest = Number(localStorage.getItem('neonRushBest') || 0);
document.getElementById('best-distance').textContent = `${savedBest}m`;

function createCoin(lane, z) {
  const coin = new THREE.Group();

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.38, 0.09, 10, 20),
    new THREE.MeshStandardMaterial({
      color: 0x63efff,
      emissive: 0x00aaff,
      emissiveIntensity: 3,
      metalness: 0.7,
      roughness: 0.2
    })
  );
  ring.rotation.y = Math.PI / 2;
  coin.add(ring);

  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.2),
    new THREE.MeshBasicMaterial({ color: 0xeaffff })
  );
  coin.add(core);

  coin.position.set(lanes[lane], 1.1, z);
  coin.userData.radius = 0.65;
  scene.add(coin);
  coins.push(coin);
}

function createBarrier(lane, z) {
  const barrier = new THREE.Group();

  const base = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.85, 0.25),
    new THREE.MeshStandardMaterial({
      color: 0x19243d,
      metalness: 0.75,
      roughness: 0.25,
      emissive: 0x08051a,
      emissiveIntensity: 0.8
    })
  );
  barrier.add(base);

  for (let x = -0.75; x <= 0.75; x += 0.75) {
    const light = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.08, 0.05),
      new THREE.MeshBasicMaterial({ color: 0xff287d })
    );
    light.position.set(x, 0.25, 0.15);
    barrier.add(light);
  }

  barrier.position.set(lanes[lane], 0.43, z);
  barrier.userData.radius = 1.15;
  scene.add(barrier);
  obstacles.push(barrier);
}

function createDrone(lane, z) {
  const drone = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 14, 8),
    new THREE.MeshStandardMaterial({
      color: 0x18233d,
      metalness: 0.85,
      roughness: 0.25
    })
  );
  drone.add(body);

  const eye = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.12, 0.08),
    new THREE.MeshBasicMaterial({ color: 0xff354f })
  );
  eye.position.z = 0.48;
  drone.add(eye);

  drone.position.set(lanes[lane], 1.25, z);
  drone.userData.radius = 1.1;
  drone.userData.isDrone = true;
  scene.add(drone);
  obstacles.push(drone);
}

function clearEntities() {
  [...coins, ...obstacles].forEach(entity => scene.remove(entity));
  coins.length = 0;
  obstacles.length = 0;
}

function resetGame() {
  clearEntities();
  levelCompleted = false;
  energy = 0;
  distance = 0;
  runSpeed = currentLevel.speed;
  spawnTimer = 0;
  coinTimer = 0;
  currentLane = 1;
  targetX = 0;
  jumpVelocity = 0;
  isJumping = false;
  isSliding = false;
  player.position.set(0, 0, 4);
  scoreElement.textContent = '0';
  distanceElement.textContent = '0';
  missionProgress.style.width = '0%';
}

function startGame() {
  initAudio();
  playStartSound();
  resetGame();
  gameState = 'running';
  document.getElementById('game-container-render').classList.remove('render-hidden');
  menuElement.classList.remove('active');
  gameOverElement.classList.remove('active');
  missionElement.classList.add('visible');
  speedLines.classList.add('active');

  runSpeed = currentLevel.speed;
  spawnTimer = 0;

  missionElement.querySelector('strong').textContent = `REACH ${currentLevel.goal}m // COLLECT ${currentLevel.coins}`;
  missionProgress.style.width = '0%';
}

function endGame() {
  if (gameState !== 'running') return;
  playCrashSound();
  gameState = 'over';
  missionElement.classList.remove('visible');
  speedLines.classList.remove('active');

  const finalDistance = Math.floor(distance);
  if (finalDistance > savedBest) {
    localStorage.setItem('neonRushBest', String(finalDistance));
  }

  document.getElementById('final-distance').textContent = `${finalDistance}m`;
  document.getElementById('final-score').textContent = String(energy);
  document.getElementById('best-distance').textContent = `${Math.max(savedBest, finalDistance)}m`;
  gameOverElement.classList.add('active');

  if (currentLevel && finalDistance >= currentLevel.goal) {
    completeLevel();
  }

  document.getElementById('level-result-name').textContent = currentLevel.name;
  document.getElementById('level-result-status').textContent = levelCompleted ? 'MISSION COMPLETE' : 'IN PROGRESS';
}

function moveLeft() {
  if (gameState !== 'running') return;
  playMoveSound();
  currentLane = Math.max(0, currentLane - 1);
  targetX = lanes[currentLane];
}

function moveRight() {
  if (gameState !== 'running') return;
  playMoveSound();
  currentLane = Math.min(2, currentLane + 1);
  targetX = lanes[currentLane];
}

function jump() {
  if (gameState === 'menu' || gameState === 'over') {
    startGame();
    return;
  }
  if (!isJumping && !isSliding) {
    initAudio();
    playJumpSound();
    jumpVelocity = 8.5;
    isJumping = true;
  }
}

// =================================
// 13. PLAYER CONTROLS
// =================================

const keys = {};

window.addEventListener('keydown', event => {
  const key = event.key.toLowerCase();
  if (['arrowleft','arrowright','arrowup',' '].includes(key)) event.preventDefault();

  if (!keys[key]) {
    if (key === 'arrowleft' || key === 'a') moveLeft();
    if (key === 'arrowright' || key === 'd') moveRight();
    if (key === ' ' || key === 'arrowup' || key === 'w') jump();
    if (key === 'arrowdown' || key === 's') {
      if (gameState === 'running' && !isJumping) {
        isSliding = true;
        slideTimer = 0.65;
      }
    }
    if (key === 'enter' && gameState !== 'running') startGame();
  }
  keys[key] = true;
});

window.addEventListener('keyup', event => {
  keys[event.key.toLowerCase()] = false;
});

document.getElementById('start-button').addEventListener('click', startGame);
document.getElementById('restart-button').addEventListener('click', startGame);
document.getElementById('move-left').addEventListener('pointerdown', moveLeft);
document.getElementById('move-right').addEventListener('pointerdown', moveRight);
document.getElementById('jump-button').addEventListener('pointerdown', jump);

// =================================
// 14. ANIMATION AND GAME LOOP
// =================================

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const delta = Math.min(clock.getDelta(), 0.05);
  const time = clock.elapsedTime;

  player.position.x = THREE.MathUtils.lerp(player.position.x, targetX, 10 * delta);

  if (isJumping) {
    player.position.y += jumpVelocity * delta;
    jumpVelocity -= 20 * delta;

    if (player.position.y <= 0) {
      player.position.y = 0;
      jumpVelocity = 0;
      isJumping = false;
    }
  }

  if (isSliding) {
    slideTimer -= delta;
    player.scale.y = THREE.MathUtils.lerp(player.scale.y, 0.58, 12 * delta);
    if (slideTimer <= 0) {
      isSliding = false;
    }
  } else {
    player.scale.y = THREE.MathUtils.lerp(player.scale.y, 1, 12 * delta);
  }

  // Road motion
  markers.forEach(marker => {
    marker.position.z += (gameState === 'running' ? runSpeed : 4) * delta;
    if (marker.position.z > 8) marker.position.z = -118;
  });

  traffic.forEach(car => {
    car.object.position.z += (gameState === 'running' ? runSpeed * 0.75 : 4) * delta;
    if (car.object.position.z > 12) {
      car.object.position.z = -115;
      car.lane = Math.floor(Math.random() * 3);
      car.object.position.x = lanes[car.lane];
    }
  });

  // Runner animation
  runnerArms[0].rotation.x = Math.sin(time * 9) * 0.55;
  runnerArms[1].rotation.x = -Math.sin(time * 9) * 0.55;
  runnerLegs[0].rotation.x = -Math.sin(time * 9) * 0.45;
  runnerLegs[1].rotation.x = Math.sin(time * 9) * 0.45;
  torso.rotation.z = Math.sin(time * 4) * 0.018;

  if (gameState === 'running') {
    distance += runSpeed * delta * 0.18;
    runSpeed = Math.min(38, 20 + distance * 0.018);
    distanceElement.textContent = String(Math.floor(distance));
    missionProgress.style.width = `${Math.min(100, Math.max(distance / currentLevel.goal, energy / currentLevel.coins) * 100)}%`;
    if (distance >= currentLevel.goal && energy >= currentLevel.coins) completeLevel();
    speedElement.textContent = `SPEED ${(runSpeed / 20).toFixed(1)}×`;

    spawnTimer -= delta;
    coinTimer -= delta;

    if (spawnTimer <= 0) {
      const lane = Math.floor(Math.random() * 3);
      if (Math.random() > 0.35) createBarrier(lane, -115);
      else createDrone(lane, -115);

      if (Math.random() > 0.35) {
        const safeLane = (lane + 1 + Math.floor(Math.random() * 2)) % 3;
        for (let i = 0; i < 3; i++) createCoin(safeLane, -105 - i * 3);
      }
      spawnTimer = Math.max(0.58, 1.2 - distance * 0.002);
    }

    if (coinTimer <= 0) {
      coinTimer = 1.8;
    }

    // Move and collect coins
    for (let i = coins.length - 1; i >= 0; i--) {
      const coin = coins[i];
      coin.position.z += runSpeed * delta;
      coin.rotation.y += 5 * delta;

      const dx = coin.position.x - player.position.x;
      const dz = coin.position.z - player.position.z;
      const dy = coin.position.y - (player.position.y + 1);

      if (Math.sqrt(dx * dx + dz * dz + dy * dy) < 1.05) {
        playCoinSound();
        energy += 1;
        scoreElement.textContent = String(energy);
        missionProgress.style.width = `${Math.min(100, Math.max(distance / currentLevel.goal, energy / currentLevel.coins) * 100)}%`;
        if (distance >= currentLevel.goal && energy >= currentLevel.coins) completeLevel();
        scene.remove(coin);
        coins.splice(i, 1);
        playCoinSound();
      } else if (coin.position.z > 12) {
        scene.remove(coin);
        coins.splice(i, 1);
      }
    }

    // Move and collide with obstacles
    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obstacle = obstacles[i];
      obstacle.position.z += runSpeed * delta;

      if (obstacle.userData.isDrone) {
        obstacle.rotation.z = Math.sin(time * 5) * 0.08;
      }

      const dx = obstacle.position.x - player.position.x;
      const dz = obstacle.position.z - player.position.z;
      const canJumpClear = obstacle.userData.isDrone ? false : player.position.y > 0.9;
      const canSlideClear = obstacle.userData.isDrone ? isSliding : false;

      if (Math.abs(dx) < 1.05 && Math.abs(dz) < 1.05 && !canJumpClear && !canSlideClear) {
        endGame();
      } else if (obstacle.position.z > 12) {
        scene.remove(obstacle);
        obstacles.splice(i, 1);
      }
    }
  }

  camera.position.x = THREE.MathUtils.lerp(camera.position.x, player.position.x * 0.12, 2 * delta);
  camera.lookAt(0, 1, -8);
  renderer.render(scene, camera);
}

animate();

// =================================
// 13. RESPONSIVE SCREEN
// =================================

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
});

// =================================
// SYNTHESIZED SOUND EFFECTS
// =================================

let audioContext = null;
let masterGain = null;
let muted = false;

function initAudio() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    audioContext = new AudioContextClass();
    masterGain = audioContext.createGain();
    masterGain.gain.value = muted ? 0 : 0.22;
    masterGain.connect(audioContext.destination);
  }

  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }
}

function playTone(frequency, duration, options = {}) {
  if (!audioContext || muted) return;

  const now = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const filter = audioContext.createBiquadFilter();

  oscillator.type = options.type || 'sine';
  oscillator.frequency.setValueAtTime(frequency, now);
  if (options.endFrequency) {
    oscillator.frequency.exponentialRampToValueAtTime(options.endFrequency, now + duration);
  }

  filter.type = 'lowpass';
  filter.frequency.value = options.filter || 3000;

  gain.gain.setValueAtTime(options.volume || 0.28, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  oscillator.start(now);
  oscillator.stop(now + duration);
}

function playCoinSound() {
  playTone(880, 0.09, { endFrequency: 1320, type: 'sine', volume: 0.18 });
  setTimeout(() => playTone(1320, 0.12, { type: 'triangle', volume: 0.12 }), 55);
}

function playJumpSound() {
  playTone(180, 0.22, { endFrequency: 520, type: 'triangle', filter: 1800, volume: 0.22 });
}

function playMoveSound() {
  playTone(120, 0.07, { endFrequency: 180, type: 'triangle', filter: 900, volume: 0.12 });
}

function playCrashSound() {
  playTone(95, 0.45, { endFrequency: 35, type: 'sawtooth', filter: 650, volume: 0.32 });
  playTone(160, 0.22, { endFrequency: 55, type: 'square', filter: 500, volume: 0.12 });
}

function playStartSound() {
  playTone(220, 0.12, { endFrequency: 440, type: 'triangle', volume: 0.18 });
  setTimeout(() => playTone(440, 0.16, { endFrequency: 880, type: 'triangle', volume: 0.15 }), 90);
}

const soundToggle = document.getElementById('sound-toggle');
soundToggle.addEventListener('click', () => {
  initAudio();
  muted = !muted;
  if (masterGain) {
    masterGain.gain.setTargetAtTime(muted ? 0 : 0.22, audioContext.currentTime, 0.03);
  }
  soundToggle.textContent = muted ? 'SOUND OFF' : 'SOUND ON';
  soundToggle.setAttribute('aria-label', muted ? 'Enable sound' : 'Mute sound');
  if (!muted) playTone(440, 0.08, { endFrequency: 660, volume: 0.12 });
});

document.getElementById('restart-button').addEventListener('click', startGame);

function returnToHome() {
  clearEntities();
  resetGame();
  gameState = 'menu';
  missionElement.classList.remove('visible');
  speedLines.classList.remove('active');
  gameOverElement.classList.remove('active');
  document.getElementById('game-container-render').classList.add('render-hidden');
  showOverlay(menuElement);
}

document.getElementById('home-button').addEventListener('click', returnToHome);
document.getElementById('game-over-home').addEventListener('click', returnToHome);

// =================================
// CAMPAIGN LEVEL SYSTEM
// =================================

const campaignLevels = [
  { name: 'DISTRICT 01', goal: 300, coins: 10, speed: 20, reward: 250, color: 0x73efff },
  { name: 'DISTRICT 02', goal: 500, coins: 16, speed: 22, reward: 400, color: 0x55d6a1 },
  { name: 'DISTRICT 03', goal: 750, coins: 22, speed: 24, reward: 600, color: 0xff49d7 },
  { name: 'DISTRICT 04', goal: 1050, coins: 30, speed: 27, reward: 850, color: 0xff8b3d },
  { name: 'DISTRICT 05', goal: 1400, coins: 40, speed: 30, reward: 1200, color: 0x9d70ff },
  { name: 'CORE 06', goal: 1800, coins: 50, speed: 34, reward: 1800, color: 0xff354f }
];

let unlockedLevel = Number(localStorage.getItem('neonRushUnlockedLevel') || 1);
let selectedLevel = Number(localStorage.getItem('neonRushSelectedLevel') || 1);
let credits = Number(localStorage.getItem('neonRushCredits') || 0);
selectedLevel = Math.min(selectedLevel, unlockedLevel);

let currentLevel = campaignLevels[selectedLevel - 1];
let levelCompleted = false;

const levelList = document.getElementById('level-list');
const campaignProgress = document.getElementById('campaign-progress');
const creditsCount = document.getElementById('credits-count');

function renderCampaign() {
  levelList.innerHTML = '';
  creditsCount.textContent = String(credits);
  campaignProgress.textContent = `${unlockedLevel} / ${campaignLevels.length}`;

  campaignLevels.forEach((level, index) => {
    const levelNumber = index + 1;
    const locked = levelNumber > unlockedLevel;
    const completed = levelNumber < unlockedLevel;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = `level-card${levelNumber === selectedLevel ? ' selected' : ''}${completed ? ' completed' : ''}`;
    button.disabled = locked;
    button.innerHTML = `
      <small>${locked ? 'LOCKED' : completed ? 'COMPLETE' : 'AVAILABLE'}</small>
      <strong>${levelNumber}</strong>
      <span>${level.reward} CR</span>
    `;

    button.addEventListener('click', () => {
      selectedLevel = levelNumber;
      currentLevel = campaignLevels[levelNumber - 1];
      localStorage.setItem('neonRushSelectedLevel', String(selectedLevel));
      renderCampaign();
    });

    levelList.appendChild(button);
  });
}

function completeLevel() {
  if (levelCompleted) return;
  levelCompleted = true;

  const reward = currentLevel.reward;
  credits += reward;
  localStorage.setItem('neonRushCredits', String(credits));

  if (selectedLevel === unlockedLevel && unlockedLevel < campaignLevels.length) {
    unlockedLevel += 1;
    localStorage.setItem('neonRushUnlockedLevel', String(unlockedLevel));
  }

  renderCampaign();

  const levelReward = document.createElement('div');
  levelReward.id = 'level-reward';
  levelReward.className = 'level-reward active';
  levelReward.innerHTML = `
    <small>MISSION COMPLETE</small>
    <strong>+${reward} CR</strong>
    <span>${selectedLevel < campaignLevels.length ? 'NEXT DISTRICT UNLOCKED' : 'ALL DISTRICTS CLEARED'}</span>
  `;
  document.getElementById('game-container').appendChild(levelReward);
  setTimeout(() => levelReward.remove(), 3000);
}

renderCampaign();
