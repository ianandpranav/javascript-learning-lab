
if (window.Worker) {
    const workerCode = `
        self.onmessage = function(event) {
            const number = event.data;
            let result = 0;

            for (let i = 1; i <= number; i++) {
                result += i;
            }

            self.postMessage(result);
        };
    `;

    const workerBlob = new Blob([workerCode], {
        type: "text/javascript"
    });

    const workerURL = URL.createObjectURL(workerBlob);

    const worker = new Worker(workerURL);

    const calculateButton = document.querySelector("#calculateButton");
    const resultElement = document.querySelector("#result");

    if (calculateButton && resultElement) {
        calculateButton.addEventListener("click", () => {
            resultElement.textContent = "Calculating...";

            worker.postMessage(100000000);
        });

        worker.onmessage = function(event) {
            resultElement.textContent = `Result: ${event.data}`;
        };
    }

    worker.onerror = function(error) {
        console.error("Worker error:", error.message);
    };

    // worker.terminate();
    // URL.revokeObjectURL(workerURL);

} else {
    console.log("Web Workers are not supported");
}
