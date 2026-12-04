
// 1. setTimeout() - Execute After Delay

setTimeout(function () {
    console.log("Hello JavaScript!");
}, 2000);


// 2. setTimeout() with Arrow Function

setTimeout(() => {
    console.log("Welcome to JavaScript Timers");
}, 3000);


// 3. setTimeout() with Arguments

function greet(name) {
    console.log("Hello", name);
}

setTimeout(greet, 2000, "Anand");


// 4. clearTimeout() - Cancel a Timer

const timeoutId = setTimeout(() => {
    console.log("This message will not appear");
}, 5000);

clearTimeout(timeoutId);

console.log("Timeout Cancelled");


// 5. setInterval() - Repeat Execution

let count = 1;

const intervalId = setInterval(() => {
    console.log("Count:", count);

    count++;

    if (count > 5) {
        clearInterval(intervalId);
        console.log("Interval Stopped");
    }
}, 1000);


// 6. clearInterval() - Stop Repeating Timer

let number = 1;

const timerId = setInterval(() => {
    console.log("Number:", number);

    number++;

    if (number > 3) {
        clearInterval(timerId);
    }
}, 2000);


// 7. Countdown Timer

let countdown = 5;

const countdownId = setInterval(() => {
    console.log("Countdown:", countdown);

    countdown--;

    if (countdown < 0) {
        clearInterval(countdownId);
        console.log("Time's Up!");
    }
}, 1000);


// 8. Delayed Function Execution

function showMessage() {
    console.log("This message appears after 4 seconds");
}

setTimeout(showMessage, 4000);


// 9. Nested setTimeout()

let nestedCount = 1;

function repeatMessage() {
    console.log("Nested Timer:", nestedCount);

    nestedCount++;

    if (nestedCount <= 3) {
        setTimeout(repeatMessage, 1000);
    }
}

setTimeout(repeatMessage, 1000);


// 10. Timer with Date Object

const clockId = setInterval(() => {
    const currentTime = new Date();

    console.log("Current Time:", currentTime.toLocaleTimeString());
}, 1000);


// 11. Stop Clock after 5 Seconds

setTimeout(() => {
    clearInterval(clockId);
    console.log("Clock Stopped");
}, 5000);


// 12. Timer ID

const myTimer = setTimeout(() => {
    console.log("Timer Executed");
}, 2000);

console.log("Timer ID:", myTimer);
