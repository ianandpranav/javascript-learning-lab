
const firstSymbol = Symbol("id");
const secondSymbol = Symbol("id");

console.log(firstSymbol);
console.log(secondSymbol);

console.log(firstSymbol === secondSymbol);


const userId = Symbol("userId");

const user = {
    name: "Anand",
    age: 23,
    [userId]: 101
};

console.log(user.name);
console.log(user[userId]);


const id1 = Symbol.for("userId");
const id2 = Symbol.for("userId");

console.log(id1 === id2);

console.log(Symbol.keyFor(id1));


const privateKey = Symbol("secret");

const student = {
    name: "Rahul",
    marks: 85,
    [privateKey]: "Hidden information"
};

console.log(Object.keys(student));

console.log(Object.getOwnPropertySymbols(student));


const numbers = {
    values: [10, 20, 30],

    [Symbol.iterator]() {
        let index = 0;
        const data = this.values;

        return {
            next() {
                if (index < data.length) {
                    return {
                        value: data[index++],
                        done: false
                    };
                }

                return {
                    value: undefined,
                    done: true
                };
            }
        };
    }
};

for (const number of numbers) {
    console.log(number);
}


const product = {
    name: "Laptop",
    price: 50000,

    [Symbol.toPrimitive](hint) {
        if (hint === "number") {
            return this.price;
        }

        return this.name;
    }
};

console.log(String(product));
console.log(Number(product));
