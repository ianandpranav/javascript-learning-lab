
const controller = new AbortController();

const signal = controller.signal;

fetch("https://jsonplaceholder.typicode.com/users", {
    signal: signal
})
    .then(response => {
        if (!response.ok) {
            throw new Error("Request failed");
        }

        return response.json();
    })
    .then(users => {
        console.log("Users:", users);
    })
    .catch(error => {
        if (error.name === "AbortError") {
            console.log("Request cancelled");
        } else {
            console.log("Error:", error.message);
        }
    });

controller.abort();


const secondController = new AbortController();

console.log("Before abort:", secondController.signal.aborted);

secondController.abort();

console.log("After abort:", secondController.signal.aborted);


const thirdController = new AbortController();

thirdController.signal.addEventListener("abort", () => {
    console.log("Operation was aborted");
});

thirdController.abort();
