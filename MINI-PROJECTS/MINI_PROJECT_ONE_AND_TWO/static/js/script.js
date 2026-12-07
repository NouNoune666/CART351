import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

let mouse = { x: 0, y: 0 }
let lastPoint = null;
let pendingPoint = null; // holds the 3d point where cat will be placed
let pendingRotation = 0; // which way the new painting faces
let lastSurface = null; // what aiming at: ground or cube
let hoveredCat = null; // cat aimed at
let currentCat = null;
const placedCats = {}; // to remember which cats are already in the world
const catMeshes = []; // list of all my cat boxes, used for clicking

// --- Core Setup ---
const scene = new THREE.Scene();

// texture loader:
const textureLoader = new THREE.TextureLoader();


// --- museum room ---
scene.background = new THREE.Color("#222222")

// floor 
const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ color: "#C4A87C" })); // wood color
ground.rotateX(-Math.PI / 2); // lays it flat
scene.add(ground);

// ceiling
const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ color: "#e4dede" })); // white ish ceiling color
ceiling.rotateX(Math.PI / 2); // lays it flat but also facing down
ceiling.position.y = 100; // top of the room
scene.add(ceiling);

// walls
const walls = []; // used to know where cats can go

function makeWall(x, z, rotation, color) { // builds a wall
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(400, 100), new THREE.MeshBasicMaterial({ color: color }));
    wall.position.set(x, 50, z); // half the height, sits on floor
    wall.rotation.y = rotation;
    scene.add(wall);
    walls.push(wall); // remembers
}

makeWall(0, -200, 0, "#793b3b"); // front wall
makeWall(0, 200, Math.PI, "#793b3b"); // back wall
makeWall(-200, 0, Math.PI / 2, "#592727"); // left wall, a bit darker for corners
makeWall(200, 0, -Math.PI / 2, "#793b3b"); // right wall

// welcome sign, writing text on 2d canvas, using it as image
const signCanvas = document.createElement("canvas");
signCanvas.width = 1024;
signCanvas.height = 128;
const pen = signCanvas.getContext("2d"); // drawing tool
pen.fillStyle = "#2d5b30" // text color
pen.font = " bold 64px sans-serif";
pen.textAlign = "center";
pen.fillText("Welcome to the Cat Museum", 512, 85); // text, x, y
const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(240, 30), // 8:1 like canvas
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(signCanvas), transparent: true }) // see through background
);
sign.position.set(0, 80, -199);
scene.add(sign);



const raycaster = new THREE.Raycaster()


const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 2000);
camera.position.set(0, 20, 150); // inside room
camera.lookAt(0, 20, -200); // look at welcome sign (to come)

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
document.body.appendChild(renderer.domElement);

const controls = new PointerLockControls(camera, renderer.domElement);
// const controls = new OrbitControls(camera, renderer.domElement)

// FPS movement variables
let moveForward = false;
let moveBackward = false;
let moveLeft = false;
let moveRight = false;
let moveUp = false; // Flag for upward movement
const speed = 500; // Controls speed of movement
const velocity = new THREE.Vector3(); // For smooth movement

// Key event handlers for FPS movement
function onKeyDown(event) { // Sets movement flags on key press
    if (event.target.tagName === "INPUT") return; // ignores keys typed in text box so you don't accidently move around
    switch (event.code) {
        case 'ArrowUp':
        case 'KeyW':
            moveForward = true;
            break;
        case 'ArrowLeft':
        case 'KeyA':
            moveLeft = true;
            break;
        case 'ArrowDown':
        case 'KeyS':
            moveBackward = true;
            break;
        case 'ArrowRight':
        case 'KeyD':
            moveRight = true;
            break;
        case 'Space': // Spacebar for upward movement
            moveUp = true;
            setTimeout(() => moveUp = false, 100) // to avoid player breaking out of bounds!
            break;
    }
}

function onKeyUp(event) { // Resets movement flags on key release
    switch (event.code) {
        case 'ArrowUp':
        case 'KeyW':
            moveForward = false;
            break;
        case 'ArrowLeft':
        case 'KeyA':
            moveLeft = false;
            break;
        case 'ArrowDown':
        case 'KeyS':
            moveBackward = false;
            break;
        case 'ArrowRight':
        case 'KeyD':
            moveRight = false;
            break;
        case 'Space': // Reset upward movement
            moveUp = false;
            break;
    }
}

document.addEventListener('keydown', onKeyDown);
document.addEventListener('keyup', onKeyUp);
// Locks mouse pointer for FPS look

// dot to replace cursor
const dot = new THREE.Mesh(
    new THREE.SphereGeometry(0.04, 16, 16),
    new THREE.MeshBasicMaterial({
        color: "black",
        name: 'material-1',
        opacity: 0.4,
        transparent: true,
    })
);
dot.position.set(0, 0, -2); // 2 units ahead of the camera
camera.add(dot);
scene.add(camera);


let elapsedTime = 0;
function animate(timer) { // Main animation loop
    requestAnimationFrame(animate);

    const delta = 0.001 * (timer - elapsedTime); // Time since last frame
    elapsedTime = timer;


    // FPS movement in camera direction
    const moveVector = new THREE.Vector3(); // Accumulates desired movement direction
    if (moveForward) {
        const forward = new THREE.Vector3();
        camera.getWorldDirection(forward); // Get camera's forward vector
        moveVector.add(forward);
    }
    if (moveBackward) {
        const backward = new THREE.Vector3();
        camera.getWorldDirection(backward);
        moveVector.add(backward.negate()); // Opposite of forward
    }
    if (moveLeft) {
        const left = new THREE.Vector3();
        camera.getWorldDirection(left).cross(camera.up); // Calculate left vector
        moveVector.add(left.negate());
    }
    if (moveRight) {
        const right = new THREE.Vector3();
        camera.getWorldDirection(right).cross(camera.up); // Calculate right vector
        moveVector.add(right);
    }
    if (moveUp) {
        moveVector.add(camera.up); // Move upward along camera's up vector
    }
    if (moveVector.length() > 0) {
        moveVector.normalize().multiplyScalar(speed); // Normalize and scale by speed
    }

    // Smooth movement with velocity interpolation
    velocity.lerp(moveVector, 0.1); // Gradually approach target velocity
    camera.position.add(velocity.clone().multiplyScalar(delta)); // Apply movement

    // Collision detection with terrain - smooth adjustment
    const targetY = ground.position.y + 20; // Desired minimum height above terrain
    if (camera.position.y < targetY) {
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.1); // Smoothly adjust height
    }
    else if (camera.position.y < targetY + 30) { // Collision with invisible aerian boundary
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.1); // Smoothly adjust height
    }

    // Prevent camera from going outside room
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -180, 180); // Clamp X position
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -180, 180); // Clamp Z position
    camera.position.y = Math.min(camera.position.y, 45); // stay under ceiling

    raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);

    renderer.render(scene, camera);

    const hits = raycaster.intersectObjects([...walls, ...catMeshes]); // everything under the dot, closest first
    const first = hits[0]; // closest thing, if any
    hoveredCat = first && catMeshes.includes(first.object) && first.object.visible ? first.object : null; // spot on a wall?
    lastPoint = first && walls.includes(first.object) ? first.point : null;
    lastSurface = lastPoint ? first.object : null;
}

animate(0);

function makeFormAppear() {
    pendingPoint = lastPoint.clone(); // copies clicked spot
    pendingRotation = lastSurface.rotation.y;; // painting faces same way as wall
    pendingPoint.x += Math.sin(pendingRotation) * 1.5; // pushes it slightly out of the wall
    pendingPoint.z += Math.cos(pendingRotation) * 1.5;
    pendingPoint.y = THREE.MathUtils.clamp(pendingPoint.y, 12, 88) // not in floor or ceiling

    document.getElementById('insertImageForm').classList.add('showing');
    controls.unlock()
}

function makeFormDisappear() {
    const overlayForm = document.getElementById('insertImageForm');
    overlayForm.classList.remove('showing');
}

window.addEventListener('click', (event) => {
    if (controls.isLocked) { // walking around
        if (hoveredCat) openCatPanel(hoveredCat); // clicked a cat
        else if (lastPoint) makeFormAppear(); // clicked the cube
    } else if (event.target === renderer.domElement || event.target.id === 'insertImageForm') { // clicked outside a panel
        makeFormDisappear();
        closeCatPanel();
        controls.lock(); // back to walking
    }
})

function openCatPanel(mesh) {
    controls.unlock();
    currentCat = mesh; // for hearts
    const c = mesh.userData // cat's mongo data
    document.getElementById('panelName').textContent = c.cat_name + ", age" + c.age + " (owner:" + c.owner + ")";
    document.getElementById('heartCount').textContent = c.hearts;
    const list = document.getElementById('commentList');
    list.innerHTML = ""; // empty old comments
    c.comments.forEach(cm => { // one line per comment
        let para = document.createElement("p");
        para.textContent = cm.user + ": " + cm.text;
        list.appendChild(para);
    });
    document.getElementById('catPanel').classList.add('showing');
}

function closeCatPanel() {
    document.getElementById('catPanel').classList.remove('showing');

}

document.getElementById('closeBtn').addEventListener('click', () => {
    closeCatPanel();
    controls.lock();
});

// heart button
document.getElementById('heartBtn').addEventListener('click', async () => {
    const params = new URLSearchParams({ imagePath: currentCat.userData.imagePath }); // which cat
    let res = await fetch("/heart?" + params); // send to flask
    if (res.ok) { // if flask no error
        currentCat.userData.hearts += 1; // updates copy
        document.getElementById('heartCount').textContent = currentCat.userData.hearts; // updates screen
    }
})

// comment button
document.getElementById('commentBtn').addEventListener('click', async () => {
    const user = document.getElementById('commentUser').value; // typed name
    const text = document.getElementById('commentText').value; // typed comment
    if (!user || !text) return; // stops if one is empty
    const params = new URLSearchParams({ imagePath: currentCat.userData.imagePath, user: user, text: text }); // data to send
    let res = await fetch("/comment?" + params); // sends to flask
    if (res.ok) {
        currentCat.userData.comments.push({ user: user, text: text }); // updates copy
        let para = document.createElement("p"); // new line
        para.textContent = user + ": " + text; // its text
        document.getElementById('commentList').appendChild(para); // show it
        document.getElementById('commentText').value = ""; //empty the box
    }
})

// search form
document.getElementById('searchForm').addEventListener('submit', async (event) => {
    event.preventDefault(); // no page reload
    const params = new URLSearchParams(new FormData(event.target)); // reads both boxes
    let res = await fetch("/pastUploads?" + params); // asks flask for matching cats
    let resJSON = await res.json();
    const keep = resJSON["test-response"].map(c => c.imagePath); // lists of matching images
    catMeshes.forEach(m => m.visible = keep.includes(m.userData.imagePath));
});

function placeCat(c) { // c = one cat document from mongo

    if (placedCats[c.imagePath]) { // if already in world
        placedCats[c.imagePath].userData = c; // refresh
        return; // no second painting
    }

    textureLoader.load("/static/" + c.imagePath, (texture) => { //loads cat image
        const frame = new THREE.Mesh(new THREE.BoxGeometry(24, 24, 2), new THREE.MeshBasicMaterial({ color: "#8a6a2f" })); // golden brown frame
        const border = new THREE.Mesh(new THREE.PlaneGeometry(22, 22), new THREE.MeshBasicMaterial({ color: "white" })); // white
        const picture = new THREE.Mesh(new THREE.PlaneGeometry(19, 19), new THREE.MeshBasicMaterial({ map: texture }));

        border.position.z = 1.5; // slightly in front of frame
        picture.position.z = 2; // slightly in front of mat
        frame.add(border, picture); // they move together
        frame.position.set(c.x, c.y, c.z); // saved spot
        frame.rotation.y = c.rotation || 0; // saved direction (is 0 for older cats)
        frame.userData = c;
        scene.add(frame);
        placedCats[c.imagePath] = frame;
        catMeshes.push(frame);
    });

}


async function displayPastCats() {
    try {
        let res = await fetch("/pastUploads"); // asking flask for cats
        let resJSON = await res.json();
        console.log("cats received:", resJSON["test-response"].length); // check: how many cats arrived
        resJSON["test-response"].forEach(c => placeCat(c)); // placing each one
    }
    catch (err) {
        console.log(err)
    }
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight; // Update camera aspect ratio
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight); // Resize renderer
});

// Handle click on start
document.getElementById('start-btn').addEventListener('click', () => {
    const overlay = document.getElementById('intro-overlay');
    overlay.classList.add('hidden');
    setTimeout(() => overlay.remove(), 700);
    controls.lock();
})

window.addEventListener("mousemove", function (event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1; //map to between -1,1
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1; //map to between -1,1
    //   console.log(mouse);
})


window.onload = function () {
    console.log("js is up and running");
    displayPastCats();


    document.querySelector("#insertImageForm").addEventListener("submit", async function (event) {
        event.preventDefault();
        console.log("cat submitted")

        makeFormDisappear();
        controls.lock();

        let form = document.querySelector("#insertImageForm")
        let data = new FormData(form)

        // adds this to the form without any input needed ("key", value)
        data.append("x", pendingPoint.x)
        data.append("y", pendingPoint.y)
        data.append("z", pendingPoint.z)
        data.append("rotation", pendingRotation)


        try {
            let res = await fetch("/catForm", {
                method: "POST",
                body: data,
            });
            let resJSON = await res.json();
            console.log(resJSON);

        } catch (err) {
            console.log(err);
        }

        displayPastCats();
    })


};

setInterval(displayPastCats, 15000); // checks for updates every 15 seconds so it changes overtime
