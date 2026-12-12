
let username = "Anand";
let age = 23;

console.log(username);
console.log(age);


let user = {
    name: "Anand",
    city: "Jaipur"
};

let anotherUser = user;

anotherUser.name = "Rahul";

console.log(user.name);
console.log(anotherUser.name);


let firstUser = {
    name: "Anand"
};

let secondUser = firstUser;

firstUser = null;

console.log(secondUser.name);


let student = {
    name: "Rahul",
    marks: 85
};

student = null;


function createUser() {
    const user = {
        name: "Anand",
        age: 23
    };

    return user;
}

const result = createUser();

console.log(result);


function createCounter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const counter = createCounter();

counter();
counter();
counter();


function createLargeData() {
    const data = new Array(100000).fill("JavaScript");

    return function () {
        return data.length;
    };
}

const getDataLength = createLargeData();

console.log(getDataLength());


let cache = new Map();

cache.set("user1", {
    name: "Anand"
});

console.log(cache.get("user1"));

cache.delete("user1");

console.log(cache.size);


let weakCache = new WeakMap();

let userObject = {
    id: 101
};

weakCache.set(userObject, "User data");

console.log(weakCache.get(userObject));

userObject = null;


let weakSet = new WeakSet();

let product = {
    name: "Laptop"
};

weakSet.add(product);

console.log(weakSet.has(product));

product = null;
