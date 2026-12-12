
const user = {
    name: "Anand",
    age: 23
};

const copiedUser = { ...user };

copiedUser.name = "Rahul";

console.log(user.name);
console.log(copiedUser.name);


const original = {
    name: "Anand",
    address: {
        city: "Jaipur",
        state: "Rajasthan"
    }
};

const shallowCopy = { ...original };

shallowCopy.name = "Rahul";
shallowCopy.address.city = "Delhi";

console.log(original.name);
console.log(original.address.city);

console.log(shallowCopy.name);
console.log(shallowCopy.address.city);


const originalArray = [10, 20, [30, 40]];

const copiedArray = [...originalArray];

copiedArray[0] = 100;
copiedArray[2][0] = 300;

console.log(originalArray);
console.log(copiedArray);


const originalUser = {
    name: "Anand",
    age: 23,
    address: {
        city: "Jaipur",
        country: "India"
    },
    skills: ["HTML", "CSS", "JavaScript"]
};

const deepCopy = structuredClone(originalUser);

deepCopy.name = "Rahul";
deepCopy.address.city = "Mumbai";
deepCopy.skills.push("React");

console.log(originalUser);
console.log(deepCopy);


const originalData = {
    date: new Date(),
    marks: new Map([
        ["Maths", 90],
        ["English", 85]
    ]),
    subjects: new Set(["Java", "JavaScript"])
};

const copiedData = structuredClone(originalData);

console.log(copiedData.date);
console.log(copiedData.marks);
console.log(copiedData.subjects);


const circularObject = {
    name: "Anand"
};

circularObject.self = circularObject;

const circularCopy = structuredClone(circularObject);

console.log(circularCopy.name);
console.log(circularCopy.self === circularCopy);


const userDetails = {
    name: "Anand",
    age: 23,
    city: "Jaipur"
};

const jsonCopy = JSON.parse(JSON.stringify(userDetails));

jsonCopy.name = "Rahul";

console.log(userDetails);
console.log(jsonCopy);
