
const price = 150000;

const indianCurrency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
});

const americanCurrency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
});

const euroCurrency = new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR"
});

console.log(indianCurrency.format(price));
console.log(americanCurrency.format(price));
console.log(euroCurrency.format(price));


const number = 1234567.89;

console.log(
    new Intl.NumberFormat("en-IN").format(number)
);

console.log(
    new Intl.NumberFormat("en-US").format(number)
);


const date = new Date();

const indianDate = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "full"
});

const americanDate = new Intl.DateTimeFormat("en-US", {
    dateStyle: "full"
});

console.log(indianDate.format(date));
console.log(americanDate.format(date));


const dateTime = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata"
});

console.log(dateTime.format(date));


const names = ["Rahul", "Anand", "Amit", "Vikas"];

const collator = new Intl.Collator("en", {
    sensitivity: "base"
});

console.log(names.sort(collator.compare));


const relativeTime = new Intl.RelativeTimeFormat("en", {
    numeric: "auto"
});

console.log(relativeTime.format(-1, "day"));
console.log(relativeTime.format(2, "day"));
console.log(relativeTime.format(3, "month"));


const pluralRules = new Intl.PluralRules("en");

console.log(pluralRules.select(1));
console.log(pluralRules.select(5));


const listFormatter = new Intl.ListFormat("en", {
    style: "long",
    type: "conjunction"
});

console.log(listFormatter.format(names));


const displayNames = new Intl.DisplayNames("en", {
    type: "region"
});

console.log(displayNames.of("IN"));
console.log(displayNames.of("US"));
console.log(displayNames.of("JP"));
