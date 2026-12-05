
const observeTarget = document.querySelector("#observeTarget");

if (observeTarget) {
    const intersectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                console.log("Element is visible");

                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.5
    });

    intersectionObserver.observe(observeTarget);
}


const mutationTarget = document.querySelector("#mutationTarget");

if (mutationTarget) {
    const mutationObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            console.log("Change detected:", mutation.type);

            if (mutation.type === "childList") {
                console.log("Child element added or removed");
            }

            if (mutation.type === "attributes") {
                console.log("Attribute changed:", mutation.attributeName);
            }

            if (mutation.type === "characterData") {
                console.log("Text content changed");
            }
        });
    });

    mutationObserver.observe(mutationTarget, {
        childList: true,
        attributes: true,
        characterData: true,
        subtree: true
    });

    // mutationObserver.disconnect();
}


const resizeTarget = document.querySelector("#resizeTarget");

if (resizeTarget) {
    const resizeObserver = new ResizeObserver((entries) => {
        entries.forEach((entry) => {
            const width = entry.contentRect.width;
            const height = entry.contentRect.height;

            console.log("Element resized");
            console.log("Width:", width);
            console.log("Height:", height);
        });
    });

    resizeObserver.observe(resizeTarget);

    // resizeObserver.unobserve(resizeTarget);
    // resizeObserver.disconnect();
}
