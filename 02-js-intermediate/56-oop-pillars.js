
class BankAccount {
    #balance;

    constructor(owner, balance) {
        this.owner = owner;
        this.#balance = balance;
    }

    deposit(amount) {
        if (amount <= 0) {
            throw new Error("Invalid deposit amount");
        }

        this.#balance += amount;

        return this.#balance;
    }

    withdraw(amount) {
        if (amount <= 0 || amount > this.#balance) {
            throw new Error("Invalid withdrawal");
        }

        this.#balance -= amount;

        return this.#balance;
    }

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount("Anand", 10000);

console.log(account.getBalance());

account.deposit(5000);
console.log(account.getBalance());

account.withdraw(2000);
console.log(account.getBalance());


class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        return `My name is ${this.name}`;
    }
}

class Developer extends Person {
    constructor(name, age, language) {
        super(name, age);
        this.language = language;
    }

    writeCode() {
        return `${this.name} writes ${this.language}`;
    }
}

const developer = new Developer("Anand", 23, "JavaScript");

console.log(developer.introduce());
console.log(developer.writeCode());


class Animal {
    makeSound() {
        return "Animal makes a sound";
    }
}

class Dog extends Animal {
    makeSound() {
        return "Dog barks";
    }
}

class Cat extends Animal {
    makeSound() {
        return "Cat meows";
    }
}

const animals = [
    new Dog(),
    new Cat(),
    new Animal()
];

animals.forEach((animal) => {
    console.log(animal.makeSound());
});


class Payment {
    pay(amount) {
        throw new Error("Pay method must be implemented");
    }
}

class UpiPayment extends Payment {
    pay(amount) {
        return `Paid ₹${amount} using UPI`;
    }
}

class CardPayment extends Payment {
    pay(amount) {
        return `Paid ₹${amount} using Card`;
    }
}

function processPayment(paymentMethod, amount) {
    console.log(paymentMethod.pay(amount));
}

processPayment(new UpiPayment(), 500);
processPayment(new CardPayment(), 1000);
