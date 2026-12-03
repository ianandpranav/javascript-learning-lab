
// 1. Window Object

console.log("Window Object:", window);


// 2. Browser Window Dimensions

console.log("Window Width:", window.innerWidth);
console.log("Window Height:", window.innerHeight);


// 3. Browser Location

console.log("Current URL:", window.location.href);
console.log("Hostname:", window.location.hostname);
console.log("Protocol:", window.location.protocol);
console.log("Pathname:", window.location.pathname);


// 4. Browser Location Methods

// window.location.reload();
// window.location.assign("https://example.com");
// window.location.replace("https://example.com");


// 5. Browser History

console.log("History Length:", window.history.length);

// window.history.back();
// window.history.forward();
// window.history.go(-1);


// 6. Browser Screen Information

console.log("Screen Width:", window.screen.width);
console.log("Screen Height:", window.screen.height);
console.log("Available Width:", window.screen.availWidth);
console.log("Available Height:", window.screen.availHeight);


// 7. Browser Navigator Information

console.log("Browser Language:", navigator.language);
console.log("Online Status:", navigator.onLine);
console.log("Platform:", navigator.platform);
console.log("User Agent:", navigator.userAgent);


// 8. Alert Message

// alert("Welcome to JavaScript BOM!");


// 9. Confirm Message

// const confirmation = confirm("Do you want to continue?");

// console.log("User Choice:", confirmation);


// 10. Prompt Message

// const userName = prompt("Enter your name");

// console.log("Username:", userName);


// 11. Open New Browser Window

// window.open("https://example.com", "_blank");


// 12. Close Current Window

// window.close();


// 13. Scroll Information

console.log("Horizontal Scroll:", window.scrollX);
console.log("Vertical Scroll:", window.scrollY);


// 14. Scroll Methods

// window.scrollTo(0, 500);
// window.scrollBy(0, 200);


// 15. Check Internet Connection

if (navigator.onLine) {
    console.log("You are Online");
} else {
    console.log("You are Offline");
}


// 16. Online and Offline Events

window.addEventListener("online", function () {
    console.log("Internet Connection Restored");
});

window.addEventListener("offline", function () {
    console.log("Internet Connection Lost");
});


// 17. Resize Event

window.addEventListener("resize", function () {
    console.log("Window Width:", window.innerWidth);
    console.log("Window Height:", window.innerHeight);
});


// 18. Before Unload Event

window.addEventListener("beforeunload", function (event) {
    event.preventDefault();
});


// 19. Device Pixel Ratio

console.log("Device Pixel Ratio:", window.devicePixelRatio);


// 20. Current Browser Origin

console.log("Current Origin:", window.location.origin);
