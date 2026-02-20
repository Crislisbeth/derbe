// 1. VARIABLES GLOBALES
let scene, camera, renderer, light, zonaCritica;
const clock = new THREE.Clock();

// Variables Raycasting (Módulo A)
const raycaster = new THREE.Raycaster();
const center = new THREE.Vector2(0, 0);
let gazeTime = 0;
let isAlarmActive = false;

// 2. CONFIGURACIÓN ESCENA
scene = new THREE.Scene();
scene.background = new THREE.Color(0x050510);
scene.fog = new THREE.FogExp2(0x050510, 0.05);

camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 3, 6);
camera.lookAt(0, 0, 0);

renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

// 3. OBJETOS
// Grid
const grid = new THREE.GridHelper(50, 50, 0x0088ff, 0x111111);
scene.add(grid);

// Luces
const ambient = new THREE.HemisphereLight(0x444444, 0x000000);
scene.add(ambient);

light = new THREE.PointLight(0x00ffff, 2, 20);
light.position.set(2, 5, 2);
scene.add(light);

const backLight = new THREE.PointLight(0xff00ff, 1, 20);
backLight.position.set(-2, 3, -2);
scene.add(backLight);

// OBJETO CENTRAL (Cubo rotando)
const cubeGeo = new THREE.OctahedronGeometry(1, 0);
const cubeMat = new THREE.MeshStandardMaterial({
    color: 0x00ddff,
    roughness: 0.1,
    metalness: 0.8
});
const cube = new THREE.Mesh(cubeGeo, cubeMat);
cube.position.y = 1;
scene.add(cube);

// ZONA CRÍTICA (Visualmente sutil - Wireframe)
const geo = new THREE.BoxGeometry(2.5, 2.5, 2.5);
const mat = new THREE.MeshBasicMaterial({
    color: 0xff0000,
    wireframe: true,
    transparent: true,
    opacity: 0.1
});
zonaCritica = new THREE.Mesh(geo, mat);
zonaCritica.position.set(0, 1, 0);
zonaCritica.name = "ZonaPeligro";
scene.add(zonaCritica);

// 4. LÓGICA (Módulo A)
function detectarPresencia(deltaTime) {
    if (isAlarmActive) return;

    raycaster.setFromCamera(center, camera);
    const intersects = raycaster.intersectObject(zonaCritica);

    if (intersects.length > 0) {
        gazeTime += deltaTime;
        // Feedback visual
        zonaCritica.material.opacity = 0.1 + (gazeTime / 10) * 0.8;

        // Console feedback
        if (Math.floor(gazeTime * 10) % 10 === 0) {
            console.log("Tiempo de exposición:", gazeTime.toFixed(1));
        }

        if (gazeTime >= 10) {
            activarAlarma();
            isAlarmActive = true;
        }
    } else {
        if (gazeTime > 0) {
            gazeTime = 0;
            zonaCritica.material.opacity = 0.1;
            console.log("Exposición interrumpida. Reset.");
        }
    }
}

function activarAlarma() {
    const panel = document.getElementById('alerta-panel');
    if (panel) panel.style.display = 'block';

    light.color.setHex(0xff0000);
    light.intensity = 4;

    let on = true;
    setInterval(() => {
        light.intensity = on ? 1 : 4;
        on = !on;
    }, 500);
}

// 5. LOOP ANIMACIÓN
function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();
    detectarPresencia(delta);

    if (zonaCritica) zonaCritica.rotation.y += 0.005;
    if (cube) {
        cube.rotation.y += 0.01;
        cube.rotation.x += 0.005;
    }

    renderer.render(scene, camera);
}

// INICIAR
animate();

// Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});