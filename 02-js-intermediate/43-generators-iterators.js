
function* generateNumbers() {
    yield 10;
    yield 20;
    yield 30;
    yield 40;
    yield 50;
}

const numbers = generateNumbers();

console.log(numbers.next());
console.log(numbers.next());
console.log(numbers.next());
console.log(numbers.next());
console.log(numbers.next());
console.log(numbers.next());


function* generateNames() {
    yield "Anand";
    yield "Rahul";
    yield "Amit";
}

for (const name of generateNames()) {
    console.log(name);
}


function* countNumbers(limit) {
    for (let i = 1; i <= limit; i++) {
        yield i;
    }
}

const counter = countNumbers(5);

console.log(counter.next().value);
console.log(counter.next().value);
console.log(counter.next().value);


function* calculate() {
    const firstNumber = yield "Enter first number";
    const secondNumber = yield "Enter second number";

    return firstNumber + secondNumber;
}

const calculation = calculate();

console.log(calculation.next());
console.log(calculation.next(10));
console.log(calculation.next(20));


const customIterator = {
    start: 1,
    end: 5,

    [Symbol.iterator]() {
        let current = this.start;
        const last = this.end;

        return {
            next() {
                if (current <= last) {
                    return {
                        value: current++,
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

for (const number of customIterator) {
    console.log(number);
}


function* infiniteNumbers() {
    let number = 1;

    while (true) {
        yield number++;
    }
}

const infiniteCounter = infiniteNumbers();

console.log(infiniteCounter.next().value);
console.log(infiniteCounter.next().value);
console.log(infiniteCounter.next().value);
