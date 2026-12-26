
const box = document.createElement("div");

box.style.width = "60px";
box.style.height = "60px";
box.style.backgroundColor = "royalblue";
box.style.position = "fixed";
box.style.left = "0px";
box.style.top = "100px";

document.body.appendChild(box);

let position = 0;

function animate() {
    position += 2;

    box.style.left = position + "px";

    if (position < window.innerWidth - 60) {
        requestAnimationFrame(animate);
    }
}

requestAnimationFrame(animate);


const animationId = requestAnimationFrame(() => {
    console.log("Animation callback executed");
});

console.log("Animation ID:", animationId);


const anotherId = requestAnimationFrame(() => {
    console.log("This animation will be cancelled");
});

cancelAnimationFrame(anotherId);
