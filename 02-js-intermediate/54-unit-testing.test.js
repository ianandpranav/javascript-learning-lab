
import { describe, it, expect } from "vitest";

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    return a / b;
}

function getUser(name, age) {
    return {
        name,
        age,
        isAdult: age >= 18
    };
}

describe("Calculator Tests", () => {

    it("should add two numbers", () => {
        expect(add(10, 20)).toBe(30);
    });

    it("should subtract two numbers", () => {
        expect(subtract(20, 10)).toBe(10);
    });

    it("should multiply two numbers", () => {
        expect(multiply(5, 5)).toBe(25);
    });

    it("should divide two numbers", () => {
        expect(divide(20, 5)).toBe(4);
    });

    it("should throw an error when dividing by zero", () => {
        expect(() => divide(10, 0)).toThrow("Cannot divide by zero");
    });

});

describe("User Tests", () => {

    it("should return correct user details", () => {
        expect(getUser("Anand", 23)).toEqual({
            name: "Anand",
            age: 23,
            isAdult: true
        });
    });

    it("should identify an adult user", () => {
        expect(getUser("Rahul", 20).isAdult).toBe(true);
    });

    it("should identify a minor user", () => {
        expect(getUser("Amit", 15).isAdult).toBe(false);
    });

});

describe("Array Tests", () => {

    const users = ["Anand", "Rahul", "Amit"];

    it("should contain three users", () => {
        expect(users).toHaveLength(3);
    });

    it("should contain Anand", () => {
        expect(users).toContain("Anand");
    });

});
