function downloadCertificate(filePath, fileName) {
    const link = document.createElement("a");
    link.href = filePath;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
VanillaTilt.init(document.querySelectorAll(".project-card"), {
    max: 12,
    speed: 400,
    glare: true,
    "max-glare": 0.25
});
document.addEventListener("keydown", function(e) {

    if (e.key.toLowerCase() === "g") {
        window.open("https://github.com/Shyam00111", "_blank");
    }

    if (e.key.toLowerCase() === "r") {
        window.open("assets/images/SHYAM P CV1.pdf", "_blank");
    }

    if (e.key.toLowerCase() === "p") {
        document.getElementById("projects").scrollIntoView({
            behavior: "smooth"
        });
    }

    if (e.key.toLowerCase() === "c") {
        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });
    }

});
if (typeof VanillaTilt !== "undefined") {
    VanillaTilt.init(document.querySelectorAll(".project-card"), {
        max: 12,
        speed: 400,
        glare: true,
        "max-glare": 0.25
    });
}
let images = [];
let currentIndex = 0;

function openGallery(project){

if(project === "api"){
images = [
"assets/images/api1.png",
"assets/images/api2.png",
"assets/images/api3.png"
];
}

if(project === "task"){
images = [
"assets/images/task1.png",
"assets/images/task2.png",
"assets/images/task3.png"
];
}

currentIndex = 0;
showImage();

var modal = new bootstrap.Modal(document.getElementById('projectGallery'));
modal.show();

}

function showImage(){

document.getElementById("galleryImages").innerHTML =
`<img src="${images[currentIndex]}" class="img-fluid rounded shadow">`;

}

function nextImage(){

currentIndex++;

if(currentIndex >= images.length){
currentIndex = 0;
}

showImage();

}

function prevImage(){

currentIndex--;

if(currentIndex < 0){
currentIndex = images.length - 1;
}

showImage();

}
function sendMessage(){

let input = document.getElementById("userInput");
let message = input.value;

if(message === "") return;

let chat = document.getElementById("chatBody");

chat.innerHTML += `<p class="user">${message}</p>`;

let reply = "I didn't understand.";

if(message.toLowerCase().includes("project")){
reply = "Shivam has built E-commerce, Task Manager and Weather API projects.";
}

if(message.toLowerCase().includes("skills")){
reply = "Shivam works with HTML, CSS, JavaScript, Node.js, Python and MySQL.";
}

if(message.toLowerCase().includes("contact")){
reply = "You can contact Shivam via LinkedIn or GitHub.";
}

chat.innerHTML += `<p class="bot">${reply}</p>`;

input.value="";
chat.scrollTop = chat.scrollHeight;

}
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

const renderer = new THREE.WebGLRenderer();

renderer.setSize(window.innerWidth, window.innerHeight);

document.getElementById("space-bg").appendChild(renderer.domElement);

const starsGeometry = new THREE.BufferGeometry();

const starVertices = [];

for(let i=0;i<10000;i++){

const x = THREE.MathUtils.randFloatSpread(2000);
const y = THREE.MathUtils.randFloatSpread(2000);
const z = THREE.MathUtils.randFloatSpread(2000);

starVertices.push(x,y,z);

}

starsGeometry.setAttribute(
'position',
new THREE.Float32BufferAttribute(starVertices,3)
);

const starsMaterial = new THREE.PointsMaterial({
color:0xffffff
});

const starField = new THREE.Points(starsGeometry, starsMaterial);

scene.add(starField);

camera.position.z = 1;

function animate(){

requestAnimationFrame(animate);

starField.rotation.x += 0.0005;
starField.rotation.y += 0.0005;

renderer.render(scene,camera);

}

animate();
function ask(text){

document.getElementById("userInput").value = text;
sendMessage();

}
function sendMessage(){

let input = document.getElementById("userInput");
let message = input.value.toLowerCase();

if(message === "") return;

let chat = document.getElementById("chatBody");

chat.innerHTML += `<p class="user">${input.value}</p>`;

let reply = "Sorry, I didn't understand. Try asking about projects, skills, education or contact.";

if(message.includes("project")){
reply = "Shivam has built projects like E-commerce platform, Task Manager and Weather API Dashboard.";
}

else if(message.includes("skill")){
reply = "Shivam works with HTML, CSS, JavaScript, Node.js, Python and MySQL.";
}

else if(message.includes("education")){
reply = "Shivam is pursuing B.Tech in Computer Science from Lovely Professional University.";
}

else if(message.includes("school")){
reply = "Shivam studied at Guru Gobind Singh Public School, Bokaro.";
}

else if(message.includes("jjk") || message.includes("ngo")){
reply = "Shivam worked with Jan Jagran Kendra NGO helping farmers promote handmade products.";
}

else if(message.includes("contact")){
reply = "You can contact Shivam via LinkedIn or GitHub.";
}

chat.innerHTML += `<p class="bot">${reply}</p>`;

input.value="";
chat.scrollTop = chat.scrollHeight;

}

