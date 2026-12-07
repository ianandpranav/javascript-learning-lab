
if ("serviceWorker" in navigator) {

    window.addEventListener("load", async () => {

        try {
            const registration = await navigator.serviceWorker.register(
                "/service-worker.js"
            );

            console.log("Service Worker registered");

            console.log("Scope:", registration.scope);

            if (registration.installing) {
                console.log("Service Worker is installing");
            } else if (registration.waiting) {
                console.log("Service Worker is waiting");
            } else if (registration.active) {
                console.log("Service Worker is active");
            }

        } catch (error) {
            console.error("Service Worker registration failed:", error);
        }

    });

} else {
    console.log("Service Workers are not supported");
}


window.addEventListener("beforeinstallprompt", (event) => {

    event.preventDefault();

    window.installPrompt = event;

    console.log("App can be installed");

});


const installButton = document.querySelector("#installButton");

if (installButton) {

    installButton.addEventListener("click", async () => {

        if (!window.installPrompt) {
            console.log("Install prompt is not available");
            return;
        }

        window.installPrompt.prompt();

        const result = await window.installPrompt.userChoice;

        console.log("Install choice:", result.outcome);

        window.installPrompt = null;

    });

}


const isInstalled = window.matchMedia(
    "(display-mode: standalone)"
).matches;

if (isInstalled) {
    console.log("App is running in installed mode");
} else {
    console.log("App is running in browser mode");
}
