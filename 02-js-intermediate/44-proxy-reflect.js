
const user = {
    name: "Anand",
    age: 23
};

const userProxy = new Proxy(user, {
    get(target, property, receiver) {
        console.log(`Accessing: ${property}`);

        return Reflect.get(target, property, receiver);
    },

    set(target, property, value, receiver) {
        if (property === "age" && value < 0) {
            console.log("Age cannot be negative");
            return false;
        }

        return Reflect.set(target, property, value, receiver);
    },

    deleteProperty(target, property) {
        console.log(`Deleting: ${property}`);

        return Reflect.deleteProperty(target, property);
    }
});

console.log(userProxy.name);
console.log(userProxy.age);

userProxy.age = 25;
console.log(userProxy.age);

userProxy.age = -5;

delete userProxy.name;

console.log(userProxy);


const product = {
    name: "Laptop",
    price: 50000
};

const productProxy = new Proxy(product, {
    get(target, property, receiver) {
        if (!(property in target)) {
            return "Property not found";
        }

        return Reflect.get(target, property, receiver);
    }
});

console.log(productProxy.name);
console.log(productProxy.price);
console.log(productProxy.brand);


const student = {
    name: "Rahul",
    marks: 85
};

const studentProxy = new Proxy(student, {
    has(target, property) {
        console.log(`Checking property: ${property}`);

        return Reflect.has(target, property);
    }
});

console.log("name" in studentProxy);
console.log("email" in studentProxy);


const account = {
    balance: 10000
};

const accountProxy = new Proxy(account, {
    set(target, property, value, receiver) {
        if (property === "balance" && value < 0) {
            throw new Error("Balance cannot be negative");
        }

        return Reflect.set(target, property, value, receiver);
    }
});

accountProxy.balance = 15000;
console.log(accountProxy.balance);
