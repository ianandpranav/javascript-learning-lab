
const container = document.createElement("div");

container.id = "myContainer";
container.textContent = "Original Content";

document.body.appendChild(container);


const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        console.log("Change detected:", mutation.type);

        if (mutation.type === "childList") {
            console.log("DOM children changed");
        }

        if (mutation.type === "attributes") {
            console.log("Changed attribute:", mutation.attributeName);
        }

        if (mutation.type === "characterData") {
            console.log("Text content changed");
        }
    });
});

observer.observe(container, {
    childList: true,
    attributes: true,
    characterData: true,
    subtree: true
});


container.textContent = "Updated Content";

container.setAttribute("class", "active");

const newElement = document.createElement("p");
newElement.textContent = "New element added";

container.appendChild(newElement);


observer.disconnect();

console.log("Observer stopped");
