const container = document.getElementById("planet-container");

if (!container || typeof THREE === "undefined") {
  console.error("Planet container or Three.js not found!");
} else {

  // SCENE
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  );

  camera.position.z = 6.2;

  // RENDERER
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
  });

  renderer.setClearColor(0x000000, 0);
renderer.setClearAlpha(0);

  renderer.setSize(
    container.clientWidth,
    container.clientHeight
  );

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );

  renderer.outputEncoding = THREE.sRGBEncoding;

  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  // EARTH GROUP
  const earthGroup = new THREE.Group();
  scene.add(earthGroup);

  const loader = new THREE.TextureLoader();

  // EARTH TEXTURE
  const earthTexture = loader.load(
    "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg"
  );

  earthTexture.encoding = THREE.sRGBEncoding;

  const earthGeometry = new THREE.SphereGeometry(
    1.4, 96, 96
  );

  const earthMaterial = new THREE.MeshStandardMaterial({
    map: earthTexture,
    roughness: 0.9,
    metalness: 0
  });

  const earth = new THREE.Mesh(
    earthGeometry,
    earthMaterial
  );

  earthGroup.add(earth);

  // CLOUDS
  const cloudTexture = loader.load(
    "https://threejs.org/examples/textures/planets/earth_clouds_1024.png"
  );

  const clouds = new THREE.Mesh(
    new THREE.SphereGeometry(1.42, 96, 96),
    new THREE.MeshStandardMaterial({
      map: cloudTexture,
      transparent: true,
      opacity: 0.35,
      depthWrite: false
    })
  );

  earthGroup.add(clouds);

  // ATMOSPHERE
  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.49, 64, 64),
    new THREE.MeshBasicMaterial({
      color: 0x168cff,
      transparent: true,
      opacity: 0.13,
      side: THREE.BackSide
    })
  );

  earthGroup.add(atmosphere);

 // CINEMATIC EARTH LIGHTING

scene.add(new THREE.AmbientLight(0xffffff, 0.45));

const sunlight = new THREE.DirectionalLight(
  0xffffff,
  1.8
);

sunlight.position.set(-3, 2, 4);
scene.add(sunlight);

const blueLight = new THREE.PointLight(
  0x0088ff,
  1.5
);

blueLight.position.set(3, -2, 3);
scene.add(blueLight);


 // PREMIUM CINEMATIC ORBIT SYSTEM

const ringGroup = new THREE.Group();
scene.add(ringGroup);

function createOrbit(radius, tube, color, opacity, tilt, arc) {
  const orbit = new THREE.Group();

  // Main glowing line
  const line = new THREE.Mesh(
    new THREE.TorusGeometry(radius, tube, 16, 240, arc),
    new THREE.MeshBasicMaterial({
      color: color,
      transparent: true,
      opacity: opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );

  // Outer soft glow
  const glow = new THREE.Mesh(
    new THREE.TorusGeometry(radius, tube * 3, 12, 240, arc),
    new THREE.MeshBasicMaterial({
      color: color,
      transparent: true,
      opacity: 0.10,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );

  orbit.add(glow);
  orbit.add(line);

  orbit.rotation.x = tilt;
  orbit.rotation.y = 0.25;

  ringGroup.add(orbit);

  return orbit;
}

// Full elegant orbit
const orbit1 = createOrbit(
  1.95, 0.009, 0x168cff, 0.85,
  1.15, Math.PI * 2
);

// Open energy orbit
const orbit2 = createOrbit(
  2.13, 0.014, 0x65dfff, 0.95,
  1.32, Math.PI * 1.65
);

// Fine outer orbit
const orbit3 = createOrbit(
  2.28, 0.006, 0x168cff, 0.65,
  1.05, Math.PI * 1.8
);

ringGroup.scale.set(1.12, 0.82, 1);

  // ANIMATION
  function animate() {

    requestAnimationFrame(animate);

    earth.rotation.y += 0.0018;
    clouds.rotation.y += 0.0022;

    ringGroup.rotation.z += 0.0005;

orbit1.rotation.z += 0.0003;
orbit2.rotation.z -= 0.0008;
orbit3.rotation.z += 0.0004;

    renderer.render(scene, camera);
  }

  animate();

  // RESPONSIVE SCREEN
  window.addEventListener("resize", () => {

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
  });

}
// FULL SCREEN ANIMATED STARFIELD

const starBackground = document.getElementById("star-background");

if (starBackground) {
  const starScene = new THREE.Scene();

  const starCamera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );

  starCamera.position.z = 15;

  const starRenderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
  });

  starRenderer.setSize(window.innerWidth, window.innerHeight);
  starRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  starBackground.appendChild(starRenderer.domElement);

  const positions = [];

  for (let i = 0; i < 1800; i++) {
    positions.push(
      (Math.random() - 0.5) * 45,
      (Math.random() - 0.5) * 28,
      (Math.random() - 0.5) * 35
    );
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );

  const material = new THREE.PointsMaterial({
    color: 0x9bdcff,
    size: 0.045,
    transparent: true,
    opacity: 0.9,
    sizeAttenuation: true
  });

  const stars = new THREE.Points(geometry, material);
  starScene.add(stars);

  function animateStars() {
    requestAnimationFrame(animateStars);

    stars.rotation.y += 0.00015;
    stars.rotation.x += 0.00004;

    starRenderer.render(starScene, starCamera);
  }

  animateStars();

  window.addEventListener("resize", () => {
    starCamera.aspect = window.innerWidth / window.innerHeight;
    starCamera.updateProjectionMatrix();

    starRenderer.setSize(window.innerWidth, window.innerHeight);
  });
}