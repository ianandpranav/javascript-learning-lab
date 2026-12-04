
// 1. Create Regular Expression

const pattern = /javascript/;

console.log(pattern);


// 2. test() - Check Pattern

const text = "I am learning javascript";

const result = /javascript/.test(text);

console.log("Match Found:", result);


// 3. test() - Case Insensitive

const message = "I Love JavaScript";

console.log(/javascript/i.test(message));


// 4. match() - Find Matching Text

const sentence = "JavaScript is easy. JavaScript is powerful.";

const matches = sentence.match(/JavaScript/g);

console.log("Matches:", matches);


// 5. search() - Find Position

const content = "I am learning JavaScript";

console.log(content.search(/JavaScript/));


// 6. replace() - Replace Text

const oldText = "I like Java";

const newText = oldText.replace(/Java/, "JavaScript");

console.log(newText);


// 7. replaceAll() - Replace All Matches

const languages = "Java, Java, Java";

const updatedLanguages = languages.replaceAll(/Java/g, "JavaScript");

console.log(updatedLanguages);


// 8. matchAll() - Find All Matches with Details

const sentence2 = "My marks are 80, 90 and 95";

const numbers = sentence2.matchAll(/\d+/g);

for (const number of numbers) {
    console.log(number[0]);
}


// 9. exec() - Find Match

const regex = /JavaScript/;

const result2 = regex.exec("I am learning JavaScript");

console.log(result2);


// 10. Character Classes

console.log(/[abc]/.test("apple"));

console.log(/[0-9]/.test("Anand123"));

console.log(/[A-Z]/.test("JavaScript"));

console.log(/[a-z]/.test("HELLO"));


// 11. Special Characters

console.log(/\d/.test("Anand123"));   // Digit
console.log(/\D/.test("Anand"));     // Non-digit
console.log(/\w/.test("Hello"));     // Word character
console.log(/\W/.test("@#$"));       // Non-word character
console.log(/\s/.test("Hello World")); // Whitespace
console.log(/\S/.test("Hello"));     // Non-whitespace


// 12. Quantifiers

console.log(/a*/.test("aaa"));       // Zero or more
console.log(/a+/.test("aaa"));       // One or more
console.log(/a?/.test("apple"));     // Zero or one
console.log(/\d{4}/.test("2026"));   // Exactly 4 digits


// 13. Start and End Patterns

console.log(/^Hello/.test("Hello World"));

console.log(/World$/.test("Hello World"));


// 14. Email Validation

const email = "anand@example.com";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

console.log("Valid Email:", emailPattern.test(email));


// 15. Mobile Number Validation (10 digits)

const mobile = "9876543210";

const mobilePattern = /^\d{10}$/;

console.log("Valid Mobile:", mobilePattern.test(mobile));


// 16. Password Validation

const password = "Anand123";

const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

console.log("Valid Password:", passwordPattern.test(password));


// 17. Extract Numbers from Text

const data = "Price is 500 and discount is 100";

const extractedNumbers = data.match(/\d+/g);

console.log("Numbers:", extractedNumbers);


// 18. Remove Extra Spaces

const userInput = "Hello    JavaScript";

const cleanText = userInput.replace(/\s+/g, " ");

console.log("Clean Text:", cleanText);


// 19. Extract Words

const paragraph = "JavaScript is a programming language";

const words = paragraph.match(/\w+/g);

console.log("Words:", words);


// 20. Replace All Digits

const phoneNumber = "9876543210";

const hiddenNumber = phoneNumber.replace(/\d/g, "*");

console.log("Hidden Number:", hiddenNumber);
