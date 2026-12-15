
function createUser(name, role) {
    return {
        name,
        role,
        login() {
            console.log(`${this.name} logged in`);
        }
    };
}

const user1 = createUser("Anand", "Admin");
const user2 = createUser("Rahul", "Student");

user1.login();
user2.login();


class Database {
    constructor() {
        if (Database.instance) {
            return Database.instance;
        }

        this.connection = "Connected";

        Database.instance = this;
    }

    getConnection() {
        return this.connection;
    }
}

const database1 = new Database();
const database2 = new Database();

console.log(database1.getConnection());
console.log(database1 === database2);


class NewsChannel {
    constructor() {
        this.subscribers = [];
    }

    subscribe(user) {
        this.subscribers.push(user);
    }

    unsubscribe(user) {
        this.subscribers = this.subscribers.filter(
            (subscriber) => subscriber !== user
        );
    }

    notify(message) {
        this.subscribers.forEach((subscriber) => {
            subscriber(message);
        });
    }
}

const news = new NewsChannel();

const anand = (message) => console.log("Anand:", message);
const rahul = (message) => console.log("Rahul:", message);

news.subscribe(anand);
news.subscribe(rahul);

news.notify("New JavaScript course available");

news.unsubscribe(rahul);

news.notify("New React course available");


const paymentMethods = {
    upi(amount) {
        console.log(`Paid ₹${amount} using UPI`);
    },

    card(amount) {
        console.log(`Paid ₹${amount} using Card`);
    },

    netBanking(amount) {
        console.log(`Paid ₹${amount} using Net Banking`);
    }
};

function makePayment(method, amount) {
    const payment = paymentMethods[method];

    if (!payment) {
        console.log("Invalid payment method");
        return;
    }

    payment(amount);
}

makePayment("upi", 500);
makePayment("card", 1000);
makePayment("netBanking", 2000);


const userModule = (function () {
    let username = "Anand";
    let password = "12345";

    function login() {
        console.log(`${username} logged in`);
    }

    function getUsername() {
        return username;
    }

    return {
        login,
        getUsername
    };
})();

userModule.login();

console.log(userModule.getUsername());

console.log(userModule.password);
