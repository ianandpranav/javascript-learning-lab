
// 1. Basic Debouncing

function debounce(callback, delay) {
    let timer;

    return function (...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            callback.apply(this, args);
        }, delay);
    };
}

function searchData(value) {
    console.log("Searching:", value);
}

const debouncedSearch = debounce(searchData, 500);

debouncedSearch("J");
debouncedSearch("Ja");
debouncedSearch("Java");
debouncedSearch("JavaScript");


// 2. Debouncing with Search Input

const searchInput = document.getElementById("searchInput");

if (searchInput) {
    const handleSearch = debounce(function (event) {
        console.log("Search Query:", event.target.value);
    }, 500);

    searchInput.addEventListener("input", handleSearch);
}


// 3. Basic Throttling

function throttle(callback, delay) {
    let lastExecution = 0;

    return function (...args) {
        const currentTime = Date.now();

        if (currentTime - lastExecution >= delay) {
            lastExecution = currentTime;

            callback.apply(this, args);
        }
    };
}

function handleScroll() {
    console.log("Scroll Event Executed");
}

const throttledScroll = throttle(handleScroll, 1000);


// 4. Throttling with Window Scroll

window.addEventListener("scroll", throttledScroll);


// 5. Debouncing with Window Resize

const handleResize = debounce(function () {
    console.log("Window Width:", window.innerWidth);
    console.log("Window Height:", window.innerHeight);
}, 500);

window.addEventListener("resize", handleResize);


// 6. Throttling with Mouse Movement

const handleMouseMove = throttle(function (event) {
    console.log("Mouse Position:", event.clientX, event.clientY);
}, 500);

document.addEventListener("mousemove", handleMouseMove);


// 7. Debouncing with API Search

async function fetchSearchResults(query) {
    if (!query.trim()) {
        return;
    }

    try {
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/posts?title_like=${encodeURIComponent(query)}`
        );

        if (!response.ok) {
            throw new Error("API Request Failed");
        }

        const data = await response.json();

        console.log("Search Results:", data);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

const debouncedApiSearch = debounce(fetchSearchResults, 500);


// 8. Attach API Search to Input

const apiSearchInput = document.getElementById("apiSearchInput");

if (apiSearchInput) {
    apiSearchInput.addEventListener("input", function (event) {
        debouncedApiSearch(event.target.value);
    });
}


// 9. Throttling with Button Click

const clickButton = document.getElementById("clickButton");

if (clickButton) {
    const handleClick = throttle(function () {
        console.log("Button Click Accepted");
    }, 2000);

    clickButton.addEventListener("click", handleClick);
}


// 10. Debouncing with Immediate First Execution

function debounceImmediate(callback, delay) {
    let timer;

    return function (...args) {
        const context = this;

        const shouldCallImmediately = !timer;

        clearTimeout(timer);

        timer = setTimeout(() => {
            timer = null;
        }, delay);

        if (shouldCallImmediately) {
            callback.apply(context, args);
        }
    };
}

const immediateSearch = debounceImmediate(function (value) {
    console.log("Immediate Search:", value);
}, 1000);

immediateSearch("JavaScript");
