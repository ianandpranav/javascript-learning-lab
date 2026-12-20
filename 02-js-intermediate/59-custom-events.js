
document.addEventListener("userLoggedIn", (event) => {
    console.log("User logged in:", event.detail.username);
});

const loginEvent = new CustomEvent("userLoggedIn", {
    detail: {
        username: "Anand",
        role: "Developer"
    }
});

document.dispatchEvent(loginEvent);


const productCard = document.createElement("div");

productCard.addEventListener("productAdded", (event) => {
    console.log("Product:", event.detail.name);
    console.log("Price:", event.detail.price);
});

const productEvent = new CustomEvent("productAdded", {
    detail: {
        name: "Laptop",
        price: 50000
    },
    bubbles: true
});

productCard.dispatchEvent(productEvent);


document.addEventListener("orderPlaced", (event) => {
    console.log("Order ID:", event.detail.orderId);
});

const orderEvent = new CustomEvent("orderPlaced", {
    detail: {
        orderId: 101,
        amount: 2500
    },
    bubbles: true
});

document.dispatchEvent(orderEvent);


const formEvent = new CustomEvent("formSubmitted", {
    cancelable: true
});

document.addEventListener("formSubmitted", (event) => {
    console.log("Form submission checked");

    event.preventDefault();
});

const result = document.dispatchEvent(formEvent);

console.log("Default prevented:", !result);
