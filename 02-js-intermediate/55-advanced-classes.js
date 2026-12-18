
class Student {
    constructor(name, age, course) {
        this.name = name;
        this.age = age;
        this.course = course;
    }

    introduce() {
        return `My name is ${this.name}. I am ${this.age} years old.`;
    }

    getDetails() {
        return {
            name: this.name,
            age: this.age,
            course: this.course
        };
    }
}

const student1 = new Student("Anand", 23, "MCA");
const student2 = new Student("Rahul", 22, "BCA");

console.log(student1.introduce());
console.log(student2.introduce());

console.log(student1.getDetails());


class BankAccount {
    constructor(accountHolder, balance) {
        this.accountHolder = accountHolder;
        this.balance = balance;
    }

    deposit(amount) {
        if (amount <= 0) {
            throw new Error("Invalid deposit amount");
        }

        this.balance += amount;

        return this.balance;
    }

    withdraw(amount) {
        if (amount <= 0 || amount > this.balance) {
            throw new Error("Invalid withdrawal");
        }

        this.balance -= amount;

        return this.balance;
    }

    getBalance() {
        return this.balance;
    }

    static getBankName() {
        return "National Bank";
    }

    static calculateInterest(balance, rate) {
        return balance * rate / 100;
    }
}

const account = new BankAccount("Anand", 10000);

console.log(account.deposit(2000));
console.log(account.withdraw(3000));
console.log(account.getBalance());

console.log(BankAccount.getBankName());
console.log(BankAccount.calculateInterest(10000, 5));


class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    get productDetails() {
        return `${this.name} costs ₹${this.price}`;
    }

    set updatePrice(newPrice) {
        if (newPrice <= 0) {
            throw new Error("Price must be positive");
        }

        this.price = newPrice;
    }
}

const product = new Product("Laptop", 50000);

console.log(product.productDetails);

product.updatePrice = 55000;

console.log(product.productDetails);


class Employee {
    static companyName = "Tech Solutions";

    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    static compareSalary(employee1, employee2) {
        return employee1.salary > employee2.salary
            ? employee1.name
            : employee2.name;
    }
}

const employee1 = new Employee("Anand", 30000);
const employee2 = new Employee("Rahul", 40000);

console.log(Employee.companyName);
console.log(Employee.compareSalary(employee1, employee2));


class Counter {
    static count = 0;

    constructor() {
        Counter.count++;
    }

    static getCount() {
        return Counter.count;
    }
}

const counter1 = new Counter();
const counter2 = new Counter();
const counter3 = new Counter();

console.log(Counter.getCount());
