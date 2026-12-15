
function slowCalculation(number) {
    let result = 0;

    for (let i = 0; i < number; i++) {
        result += i;
    }

    return result;
}

function memoize(callback) {
    const cache = new Map();

    return function (number) {
        if (cache.has(number)) {
            console.log("Getting result from cache");
            return cache.get(number);
        }

        const result = callback(number);

        cache.set(number, result);

        return result;
    };
}

const optimizedCalculation = memoize(slowCalculation);

console.log(optimizedCalculation(1000000));
console.log(optimizedCalculation(1000000));


function calculateFactorial(number) {
    if (number <= 1) {
        return 1;
    }

    return number * calculateFactorial(number - 1);
}

const factorialCache = new Map();

function optimizedFactorial(number) {
    if (factorialCache.has(number)) {
        return factorialCache.get(number);
    }

    const result = calculateFactorial(number);

    factorialCache.set(number, result);

    return result;
}

console.log(optimizedFactorial(5));
console.log(optimizedFactorial(6));


function debounce(callback, delay) {
    let timer;

    return function (...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            callback.apply(this, args);
        }, delay);
    };
}

const search = debounce((value) => {
    console.log("Searching:", value);
}, 500);

const searchInput = document.querySelector("#searchInput");

if (searchInput) {
    searchInput.addEventListener("input", (event) => {
        search(event.target.value);
    });
}


function throttle(callback, delay) {
    let lastExecution = 0;

    return function (...args) {
        const now = Date.now();

        if (now - lastExecution >= delay) {
            lastExecution = now;
            callback.apply(this, args);
        }
    };
}

const handleScroll = throttle(() => {
    console.log("Scroll event handled");
}, 1000);

window.addEventListener("scroll", handleScroll);


const container = document.querySelector("#container");

if (container) {
    const fragment = document.createDocumentFragment();

    for (let i = 1; i <= 100; i++) {
        const item = document.createElement("p");

        item.textContent = `Item ${i}`;

        fragment.appendChild(item);
    }

    container.appendChild(fragment);
}


let animationId;

function animate() {
    const element = document.querySelector("#animationBox");

    if (element) {
        element.style.transform = `translateX(${Math.random() * 200}px)`;
    }

    animationId = requestAnimationFrame(animate);
}

const startButton = document.querySelector("#startAnimation");
const stopButton = document.querySelector("#stopAnimation");

if (startButton && stopButton) {
    startButton.addEventListener("click", () => {
        if (!animationId) {
            animate();
        }
    });

    stopButton.addEventListener("click", () => {
        cancelAnimationFrame(animationId);
        animationId = null;
    });
}


const startTime = performance.now();

slowCalculation(1000000);

const endTime = performance.now();

console.log("Execution time:", endTime - startTime, "ms");
