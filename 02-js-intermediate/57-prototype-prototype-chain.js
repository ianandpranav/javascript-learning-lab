
const user = {
    name: "Anand",
    age: 23
};

console.log(user.name);
console.log(user.toString());

console.log(Object.getPrototypeOf(user));


function Student(name, course) {
    this.name = name;
    this.course = course;
}

Student.prototype.introduce = function () {
    return `My name is ${this.name} and I study ${this.course}`;
};

const student1 = new Student("Anand", "MCA");
const student2 = new Student("Rahul", "BCA");

console.log(student1.introduce());
console.log(student2.introduce());

console.log(student1.introduce === student2.introduce);


const animal = {
    eat() {
        return "Animal is eating";
    }
};

const dog = Object.create(animal);

dog.name = "Tommy";

console.log(dog.name);
console.log(dog.eat());

console.log(Object.getPrototypeOf(dog) === animal);


const person = {
    greet() {
        return `Hello ${this.name}`;
    }
};

const developer = Object.create(person);

developer.name = "Anand";

console.log(developer.greet());


class Employee {
    constructor(name) {
        this.name = name;
    }

    work() {
        return `${this.name} is working`;
    }
}

class Manager extends Employee {
    manage() {
        return `${this.name} is managing the team`;
    }
}

const manager = new Manager("Rahul");

console.log(manager.work());
console.log(manager.manage());

console.log(Object.getPrototypeOf(Manager.prototype) === Employee.prototype);


const firstObject = {
    name: "First"
};

const secondObject = {
    age: 23
};

Object.setPrototypeOf(secondObject, firstObject);

console.log(secondObject.age);
console.log(secondObject.name);


const product = {
    name: "Laptop",
    price: 50000
};

console.log(Object.hasOwn(product, "name"));
console.log(Object.hasOwn(product, "toString"));

console.log("name" in product);
console.log("toString" in product);


const prototype = {
    category: "Electronics"
};

const mobile = Object.create(prototype);

mobile.brand = "Samsung";

console.log(Object.keys(mobile));
console.log(Object.getOwnPropertyNames(mobile));
console.log(Object.getPrototypeOf(mobile));
