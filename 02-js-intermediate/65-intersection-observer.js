
const heading = document.createElement("h2");
heading.textContent = "Scroll down to see elements";
document.body.appendChild(heading);

const container = document.createElement("div");

container.style.marginTop = "700px";

document.body.appendChild(container);

for (let i = 1; i <= 5; i++) {
    const box = document.createElement("div");

    box.textContent = `Section ${i}`;
    box.style.height = "150px";
    box.style.margin = "20px";
    box.style.padding = "20px";
    box.style.backgroundColor = "royalblue";
    box.style.color = "white";

    container.appendChild(box);
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            console.log(entry.target.textContent, "is visible");

            entry.target.style.backgroundColor = "green";

            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5
});

document.querySelectorAll("div div").forEach((element) => {
    observer.observe(element);
});
