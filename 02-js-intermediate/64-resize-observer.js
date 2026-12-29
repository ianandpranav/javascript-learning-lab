
const box = document.createElement("div");

box.style.width = "200px";
box.style.height = "150px";
box.style.backgroundColor = "royalblue";
box.style.resize = "both";
box.style.overflow = "auto";
box.style.padding = "10px";
box.style.color = "white";

box.textContent = "Resize this box";

document.body.appendChild(box);


const observer = new ResizeObserver((entries) => {
    entries.forEach((entry) => {
        console.log("Element:", entry.target);
        console.log("Width:", entry.contentRect.width);
        console.log("Height:", entry.contentRect.height);
    });
});

observer.observe(box);


const card = document.createElement("div");

card.style.width = "300px";
card.style.height = "100px";
card.style.backgroundColor = "orange";
card.textContent = "Dashboard Card";

document.body.appendChild(card);

const cardObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
        const width = entry.contentRect.width;

        if (width < 200) {
            entry.target.textContent = "Small Card";
        } else {
            entry.target.textContent = "Large Card";
        }
    }
});

cardObserver.observe(card);


setTimeout(() => {
    card.style.width = "150px";
}, 2000);


setTimeout(() => {
    observer.disconnect();
    cardObserver.disconnect();

    console.log("Observers stopped");
}, 10000);
