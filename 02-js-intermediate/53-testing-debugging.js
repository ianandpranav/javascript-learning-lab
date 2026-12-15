
const username = "Anand";
const age = 23;

console.log("Username:", username);
console.info("User information loaded");
console.warn("This is a warning");
console.error("This is an error");


const student = {
    name: "Anand",
    age: 23,
    course: "MCA",
    marks: 85
};

console.table(student);


function add(a, b) {
    return a + b;
}

console.assert(add(10, 20) === 30, "Addition test failed");
console.assert(add(5, 5) === 10, "Addition test failed");
console.assert(add(2, 3) === 10, "Expected result was incorrect");


function calculateDiscount(price, discount) {
    if (price < 0 || discount < 0 || discount > 100) {
        throw new Error("Invalid price or discount");
    }

    return price - (price * discount / 100);
}

try {
    const result = calculateDiscount(1000, 20);
    console.log("Final price:", result);
} catch (error) {
    console.error(error.message);
}


function multiply(a, b) {
    return a * b;
}

function testMultiply() {
    console.assert(multiply(2, 3) === 6, "Test 1 failed");
    console.assert(multiply(5, 5) === 25, "Test 2 failed");
    console.assert(multiply(10, 0) === 0, "Test 3 failed");

    console.log("Multiplication tests completed");
}

testMultiply();


function calculateTotal(price, quantity) {
    return price * quantity;
}

const testCases = [
    { price: 100, quantity: 2, expected: 200 },
    { price: 50, quantity: 4, expected: 200 },
    { price: 25, quantity: 3, expected: 75 }
];

testCases.forEach((test, index) => {
    const actual = calculateTotal(test.price, test.quantity);

    console.assert(
        actual === test.expected,
        `Test ${index + 1} failed`
    );
});


console.group("Student Details");
console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("Marks:", student.marks);
console.groupEnd();


console.time("Calculation");

let total = 0;

for (let i = 0; i < 1000000; i++) {
    total += i;
}

console.timeEnd("Calculation");


function findUser(users, id) {
    return users.find((user) => user.id === id);
}

const users = [
    { id: 1, name: "Anand" },
    { id: 2, name: "Rahul" },
    { id: 3, name: "Amit" }
];

console.log(findUser(users, 2));


function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    return a / b;
}

try {
    console.log(divide(10, 2));
    console.log(divide(10, 0));
} catch (error) {
    console.error("Error:", error.message);
}
