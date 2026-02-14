// ============================================
// Day 4.2: Function Types
// ============================================

// --------------------------------------------
// 1. BASIC FUNCTION TYPES
// --------------------------------------------
type MathOperation = (a: number, b: number) => number;

// Functions that match this type
const add: MathOperation = (a, b) => a + b;
const subtract: MathOperation = (a, b) => a - b;
const multiply: MathOperation = (a, b) => a * b;

console.log("=== Basic Function Types ===");
console.log("Add 5 + 3:", add(5, 3));
console.log("Subtract 5 - 3:", subtract(5, 3));
console.log("Multiply 5 * 3:", multiply(5, 3));

// --------------------------------------------
// 2. FUNCTIONS AS PARAMETERS (CALLBACKS)
// --------------------------------------------

type NumberValidator = (value: number) => boolean;

function filterNumbers(numbers: number[], validator: NumberValidator): number[] {
    return numbers.filter(validator);
}

const isEven: NumberValidator = (n) => n % 2 === 0;
const isPositive: NumberValidator = (n) => n > 0;

const numbers = [1, -2, 3, -4, 5, 6];

console.log("\n=== Functions as Parameters ===");
console.log("Original:", numbers);
console.log("Even numbers:", filterNumbers(numbers, isEven));
console.log("Positive numbers:", filterNumbers(numbers, isPositive));

// --------------------------------------------
// 3. OPTIONAL PARAMETERS & DEFAULT VALUES
// --------------------------------------------

type Greeter = (name: string, greeting?: string) => string;

const greet: Greeter = (name, greeting = "Hello") => {
    return `${greeting}, ${name}!`;
};

console.log("\n=== Optional Parameters ===");
console.log(greet("Alice"));
console.log(greet("Bob", "Hi"));

// --------------------------------------------
// 4. VOID RETURN TYPE
// --------------------------------------------

type Logger = (message: string) => void;

const consoleLogger: Logger = (message) => {
    console.log(`[LOG]: ${message}`);
};

const silentLogger: Logger = (message) => {
    // Do nothing
};

console.log("\n=== Void Return Type ===");
consoleLogger("This is a log message");

// --------------------------------------------
// 5. FUNCTION TYPES IN OBJECTS
// --------------------------------------------

type User = {
    name: string;
    email: string;
    greet: () => string;
    sendEmail: (subject: string, body: string) => void;
};

const user: User = {
    name: "Alice",
    email: "alice@example.com",
    greet() {
        return `Hello, I'm ${this.name}`;
    },
    sendEmail(subject, body) {
        console.log(`Sending email to ${this.email}: ${subject}`);
    }
};

console.log("\n=== Functions in Objects ===");
console.log(user.greet());
user.sendEmail("Welcome", "Thank you for signing up!");

// --------------------------------------------
// 6. REST PARAMETERS
// --------------------------------------------

type Sum = (...numbers: number[]) => number;

const sum: Sum = (...numbers) => {
    return numbers.reduce((acc, n) => acc + n, 0);
};

console.log("\n=== Rest Parameters ===");
console.log("Sum of 1, 2, 3:", sum(1, 2, 3));
console.log("Sum of 1, 2, 3, 4, 5:", sum(1, 2, 3, 4, 5));

// --------------------------------------------
// 7. ARRAY METHODS WITH FUNCTION TYPES
// --------------------------------------------

const users = [
    { id: 1, name: "Alice", active: true },
    { id: 2, name: "Bob", active: false },
    { id: 3, name: "Charlie", active: true }
];

// map: (item: T) => U
const userNames: string[] = users.map((user) => user.name);

// filter: (item: T) => boolean
const activeUsers = users.filter((user) => user.active);

// find: (item: T) => boolean
const userBob = users.find((user) => user.name === "Bob");

// reduce: (acc: U, item: T) => U
const userCount = users.reduce((count, user) => count + 1, 0);

console.log("\n=== Array Methods ===");
console.log("User names:", userNames);
console.log("Active users:", activeUsers);
console.log("Found user:", userBob);
console.log("Total users:", userCount);

// --------------------------------------------
// 8. EVENT HANDLERS (REAL-WORLD PATTERN)
// --------------------------------------------

type ButtonClickHandler = (event: { target: string; timestamp: Date }) => void;

type Button = {
    label: string;
    onClick: ButtonClickHandler;
};

const submitButton: Button = {
    label: "Submit",
    onClick(event) {
        console.log(`Button "${event.target}" clicked at ${event.timestamp}`);
    }
};

console.log("\n=== Event Handlers ===");
submitButton.onClick({ target: "Submit", timestamp: new Date() });

// --------------------------------------------
// KEY TAKEAWAYS
// --------------------------------------------

console.log("\n=== Function Type Syntax ===");
console.log("Basic: (a: number) => number");
console.log("Multiple params: (a: number, b: string) => boolean");
console.log("Optional: (name: string, age?: number) => void");
console.log("Rest params: (...items: string[]) => void");
console.log("No return: (message: string) => void");
