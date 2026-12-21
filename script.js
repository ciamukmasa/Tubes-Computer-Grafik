import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color('#24182e');

// CAMERA
const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(8, 7, 10);

// RENDERER
const container = document.getElementById('scene-container');

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(container.clientWidth, container.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// ORBIT CONTROL
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1, 0);

// LIGHTING
const ambientLight = new THREE.AmbientLight('#ffffff', 1.5);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight('#ffffff', 2);
mainLight.position.set(5, 10, 5);
mainLight.castShadow = true;
scene.add(mainLight);

// MATERIALS
const purple = new THREE.MeshStandardMaterial({ color: '#8e62ad' });
const lightPurple = new THREE.MeshStandardMaterial({ color: '#c9a5df' });
const pink = new THREE.MeshStandardMaterial({ color: '#e9a9cf' });
const white = new THREE.MeshStandardMaterial({ color: '#f5edf8' });
const black = new THREE.MeshStandardMaterial({ color: '#24202a' });
const wood = new THREE.MeshStandardMaterial({ color: '#795b4b' });

// OBJECT STORAGE
const objects = {};

function createBox(name, width, height, depth, material, x, y, z) {
    const geometry = new THREE.BoxGeometry(width, height, depth);
    const mesh = new THREE.Mesh(geometry, material);

    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    scene.add(mesh);

    if (!objects[name]) {
        objects[name] = new THREE.Group();
        scene.remove(mesh);
        objects[name].add(mesh);
        objects[name].position.set(0, 0, 0);
        scene.add(objects[name]);
    } else {
        objects[name].add(mesh);
    }

    return mesh;
}

// FLOOR
const floor = new THREE.Mesh(
    new THREE.BoxGeometry(12, 0.2, 12),
    new THREE.MeshStandardMaterial({ color: '#bda6c9' })
);

floor.position.y = -0.1;
floor.receiveShadow = true;
scene.add(floor);

// WALLS
createBox('wall', 12, 6, 0.2, purple, 0, 3, -6);
createBox('wall', 0.2, 6, 12, purple, -6, 3, 0);

// BED
createBox('bed', 3.5, 0.5, 4, black, 0, 0.4, 2);
createBox('bed', 3.4, 0.25, 3.8, lightPurple, 0, 0.8, 2);
createBox('bed', 3.5, 1.2, 0.3, purple, 0, 0.6, 4);

// PILLOWS
createBox('bed', 0.9, 0.3, 0.7, pink, -0.9, 1.05, 3.3);
createBox('bed', 0.9, 0.3, 0.7, white, 0.9, 1.05, 3.3);

// STUDY DESK
createBox('desk', 2.5, 0.2, 1.2, wood, 3, 1.3, -2);
createBox('desk', 0.15, 1.3, 0.15, wood, 2, 0.65, -2.4);
createBox('desk', 0.15, 1.3, 0.15, wood, 4, 0.65, -2.4);
createBox('desk', 0.15, 1.3, 0.15, wood, 2, 0.65, -1.6);
createBox('desk', 0.15, 1.3, 0.15, wood, 4, 0.65, -1.6);

// CHAIR
createBox('chair', 1, 0.2, 1, pink, 3, 0.7, -0.2);
createBox('chair', 1, 1, 0.2, purple, 3, 1.2, -0.7);

// WARDROBE
createBox('wardrobe', 1.5, 3, 1, black, -4.8, 1.5, -3);
createBox('wardrobe', 0.05, 2.8, 0.05, pink, -4, 1.5, -2.5);

// GUITAR
const guitarBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.65, 32, 32),
    pink
);
guitarBody.scale.set(0.8, 1.1, 0.25);
guitarBody.position.set(4.5, 1, 3);
scene.add(guitarBody);

const guitarNeck = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 2, 0.15),
    wood
);
guitarNeck.position.set(4.5, 2.2, 3);
scene.add(guitarNeck);

objects.guitar = new THREE.Group();
objects.guitar.add(guitarBody);
objects.guitar.add(guitarNeck);
scene.add(objects.guitar);

// PLANT
const plantPot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4, 0.3, 0.7, 24),
    pink
);
plantPot.position.set(-4, 0.35, 3);
scene.add(plantPot);

const plantLeaves = new THREE.Mesh(
    new THREE.SphereGeometry(0.8, 24, 24),
    new THREE.MeshStandardMaterial({ color: '#477d55' })
);
plantLeaves.position.set(-4, 1.3, 3);
scene.add(plantLeaves);

objects.plant = new THREE.Group();
objects.plant.add(plantPot);
objects.plant.add(plantLeaves);
scene.add(objects.plant);

// LAMP
const lampBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 0.15, 24),
    black
);
lampBase.position.set(4.5, 0.1, -4);
scene.add(lampBase);

const lampStand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 2.5, 16),
    wood
);
lampStand.position.set(4.5, 1.3, -4);
scene.add(lampStand);

const lampShade = new THREE.Mesh(
    new THREE.ConeGeometry(0.6, 0.7, 24),
    pink
);
lampShade.position.set(4.5, 2.8, -4);
scene.add(lampShade);

objects.lamp = new THREE.Group();
objects.lamp.add(lampBase);
objects.lamp.add(lampStand);
objects.lamp.add(lampShade);
scene.add(objects.lamp);

// POSTER
const poster = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 2.2, 0.08),
    pink
);
poster.position.set(-2.5, 3.2, -5.8);
scene.add(poster);

const posterText = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 1.8, 0.05),
    black
);
posterText.position.set(-2.5, 3.2, -5.72);
scene.add(posterText);

objects.poster = new THREE.Group();
objects.poster.add(poster);
objects.poster.add(posterText);
scene.add(objects.poster);

// VINYL RECORD
const vinyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.8, 0.8, 0.08, 48),
    black
);
vinyl.rotation.x = Math.PI / 2;
vinyl.position.set(1.5, 3.5, -5.7);
scene.add(vinyl);

const vinylCenter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 0.1, 32),
    pink
);
vinylCenter.rotation.x = Math.PI / 2;
vinylCenter.position.set(1.5, 3.5, -5.65);
scene.add(vinylCenter);

objects.vinyl = new THREE.Group();
objects.vinyl.add(vinyl);
objects.vinyl.add(vinylCenter);
scene.add(objects.vinyl);

// CARPET
const carpet = new THREE.Mesh(
    new THREE.BoxGeometry(4, 0.08, 3),
    pink
);
carpet.position.set(0, 0.05, -0.5);
scene.add(carpet);

// OBJECT SELECTION
const select = document.getElementById('objectSelect');

let selectedObject = objects.bed;

function updateSelection() {
    selectedObject = objects[select.value];

    if (!selectedObject) return;

    document.getElementById('posX').value = selectedObject.position.x;
    document.getElementById('posY').value = selectedObject.position.y;
    document.getElementById('posZ').value = selectedObject.position.z;
    document.getElementById('rotationY').value = selectedObject.rotation.y;
    document.getElementById('scale').value = selectedObject.scale.x;
}

select.addEventListener('change', updateSelection);
updateSelection();

// TRANSFORM CONTROLS
function updateTransform() {
    if (!selectedObject) return;

    selectedObject.position.x =
        Number(document.getElementById('posX').value);

    selectedObject.position.y =
        Number(document.getElementById('posY').value);

    selectedObject.position.z =
        Number(document.getElementById('posZ').value);

    selectedObject.rotation.y =
        Number(document.getElementById('rotationY').value);

    const scale = Number(document.getElementById('scale').value);
    selectedObject.scale.set(scale, scale, scale);
}

['posX', 'posY', 'posZ', 'rotationY', 'scale'].forEach(id => {
    document.getElementById(id).addEventListener('input', updateTransform);
});

// CAMERA VIEWS
document.getElementById('frontView').addEventListener('click', () => {
    camera.position.set(0, 4, 15);
    controls.target.set(0, 1, 0);
});

document.getElementById('topView').addEventListener('click', () => {
    camera.position.set(0, 16, 0.01);
    controls.target.set(0, 0, 0);
});

// LIGHTING CONTROL
document.getElementById('lightIntensity').addEventListener('input', event => {
    ambientLight.intensity = Number(event.target.value);
});

document.getElementById('lightColor').addEventListener('input', event => {
    mainLight.color.set(event.target.value);
});

// DAY AND NIGHT
document.getElementById('dayMode').addEventListener('click', () => {
    scene.background.set('#c8b5d8');
    ambientLight.intensity = 2;
    mainLight.intensity = 2;
});

document.getElementById('nightMode').addEventListener('click', () => {
    scene.background.set('#171020');
    ambientLight.intensity = 0.4;
    mainLight.intensity = 0.6;
});

// PHOTO UPLOAD
document.getElementById('photoUpload').addEventListener('change', event => {
    const file = event.target.files[0];

    if (!file) return;

    const url = URL.createObjectURL(file);
    const textureLoader = new THREE.TextureLoader();

    textureLoader.load(url, texture => {
        poster.material = new THREE.MeshStandardMaterial({
            map: texture
        });
        URL.revokeObjectURL(url);
    });
});

// ANIMATION
function animate() {
    requestAnimationFrame(animate);

    controls.update();
    renderer.render(scene, camera);
}

animate();

// RESPONSIVE
window.addEventListener('resize', () => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
});