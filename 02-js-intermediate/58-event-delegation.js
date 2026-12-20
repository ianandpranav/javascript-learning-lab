
const productList = document.querySelector("#productList");

if (productList) {
    productList.addEventListener("click", (event) => {
        const button = event.target.closest(".delete-btn");

        if (!button || !productList.contains(button)) {
            return;
        }

        const product = button.closest(".product");

        if (product) {
            product.remove();
        }
    });
}


const todoList = document.querySelector("#todoList");

if (todoList) {
    todoList.addEventListener("click", (event) => {
        const button = event.target.closest(".complete-btn");

        if (!button || !todoList.contains(button)) {
            return;
        }

        const task = button.closest(".task");

        if (task) {
            task.classList.toggle("completed");
        }
    });
}


const table = document.querySelector("#studentTable");

if (table) {
    table.addEventListener("click", (event) => {
        const row = event.target.closest("tr");

        if (!row || !table.contains(row)) {
            return;
        }

        console.log("Selected student:", row.dataset.name);
    });
}


const menu = document.querySelector("#navigationMenu");

if (menu) {
    menu.addEventListener("click", (event) => {
        const link = event.target.closest("a");

        if (!link || !menu.contains(link)) {
            return;
        }

        console.log("Selected menu:", link.textContent.trim());
    });
}


const addButton = document.querySelector("#addProduct");
const productContainer = document.querySelector("#productList");

if (addButton && productContainer) {
    addButton.addEventListener("click", () => {
        const product = document.createElement("div");

        product.className = "product";
        product.innerHTML = `
            <span>New Product</span>
            <button class="delete-btn">Delete</button>
        `;

        productContainer.appendChild(product);
    });
}


const actionContainer = document.querySelector("#actionContainer");

if (actionContainer) {
    actionContainer.addEventListener("click", (event) => {
        const action = event.target.closest("[data-action]");

        if (!action || !actionContainer.contains(action)) {
            return;
        }

        const actionName = action.dataset.action;

        if (actionName === "edit") {
            console.log("Edit clicked");
        }

        if (actionName === "delete") {
            console.log("Delete clicked");
        }

        if (actionName === "view") {
            console.log("View clicked");
        }
    });
}
