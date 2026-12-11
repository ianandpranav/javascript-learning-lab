
const normalNumber = 9007199254740991;

console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_SAFE_INTEGER);


const bigNumber = 9007199254740993n;

console.log(bigNumber);
console.log(typeof bigNumber);


const firstNumber = 10000000000000000n;
const secondNumber = 20000000000000000n;

console.log(firstNumber + secondNumber);
console.log(firstNumber - secondNumber);
console.log(firstNumber * secondNumber);
console.log(firstNumber / secondNumber);
console.log(firstNumber % secondNumber);


const a = 100n;
const b = 50n;

console.log(a > b);
console.log(a === b);
console.log(a == 100);


const number = 500;

const convertedBigInt = BigInt(number);

console.log(convertedBigInt);


const bigIntValue = 2500n;

const convertedNumber = Number(bigIntValue);

console.log(convertedNumber);


const largeInteger = 12345678901234567890n;

console.log(largeInteger.toString());


const invalidNumber = NaN;

console.log(Number.isNaN(invalidNumber));
console.log(Number.isFinite(100));
console.log(Number.isInteger(25));
console.log(Number.isSafeInteger(9007199254740991));


const decimalNumber = 12.567;

console.log(decimalNumber.toFixed(2));
console.log(Number.parseInt("150"));
console.log(Number.parseFloat("12.75"));


console.log(Math.round(12.6));
console.log(Math.floor(12.9));
console.log(Math.ceil(12.1));
console.log(Math.trunc(12.9));
console.log(Math.abs(-25));
console.log(Math.max(10, 20, 30));
console.log(Math.min(10, 20, 30));
