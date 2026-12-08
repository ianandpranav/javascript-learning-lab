
export const appName = "StudyPilot";

export const appVersion = "1.0.0";


export function greetUser(name) {
    return `Welcome, ${name}!`;
}


export function add(a, b) {
    return a + b;
}


export function calculatePercentage(obtained, total) {
    return (obtained / total) * 100;
}


export class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    getDetails() {
        return `${this.name} - ${this.email}`;
    }
}


export default function getAppInfo() {
    return {
        name: appName,
        version: appVersion
    };
}
