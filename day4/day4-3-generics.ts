// ============================================
// Day 4.3: Generics Basics (Just Enough to Read)
// ============================================
// --------------------------------------------
// 1. READING BUILT-IN GENERICS
// --------------------------------------------

// Array<T> - Array of type T
const numbers: Array<number> = [1, 2, 3];
const strings: Array<string> = ["a", "b", "c"];

// Same as:
const numbers2: number[] = [1, 2, 3];
const strings2: string[] = ["a", "b", "c"];

console.log("=== Arrays with Generics ===");
console.log("Numbers:", numbers);
console.log("Strings:", strings);

// --------------------------------------------
// 2. PROMISE<T> - VERY COMMON!
// --------------------------------------------

// Promise<T> means "a Promise that resolves to type T"

async function fetchUser(): Promise<{ id: number; name: string }> {
    // Simulating API call
    return { id: 1, name: "Alice" };
}

async function fetchNumber(): Promise<number> {
    return 42;
}

console.log("\n=== Promises ===");

fetchUser().then(user => {
    console.log("User:", user);
    // TypeScript knows 'user' has id and name
});

fetchNumber().then(num => {
    console.log("Number:", num);
    // TypeScript knows 'num' is a number
});

// --------------------------------------------
// 3. RECORD<K, V> - WE SAW THIS BEFORE!
// --------------------------------------------

// Record<K, V> uses generics!
// K = key type, V = value type

type UserMap = Record<string, { name: string; age: number }>;

const users: UserMap = {
    "user1": { name: "Alice", age: 25 },
    "user2": { name: "Bob", age: 30 }
};

console.log("\n=== Record (using generics) ===");
console.log("Users:", users);

// --------------------------------------------
// 4. PARTIAL<T>, PICK<T, K>, OMIT<T, K>
// --------------------------------------------

// These all use generics!

type User = {
    id: number;
    name: string;
    email: string;
};

// Partial<T> - T is the type parameter
type PartialUser = Partial<User>;

// Pick<T, K> - T is the type, K is the keys
type UserPreview = Pick<User, "id" | "name">;

// Omit<T, K> - T is the type, K is the keys to remove
type UserWithoutId = Omit<User, "id">;

console.log("\n=== Utility Types (all use generics) ===");
console.log("✅ Partial<User> - all fields optional");
console.log("✅ Pick<User, 'id' | 'name'> - only id and name");
console.log("✅ Omit<User, 'id'> - everything except id");

// --------------------------------------------
// 5. SIMPLE GENERIC FUNCTION
// --------------------------------------------

// Generic function - works with any type
function getFirstItem<T>(items: T[]): T | undefined {
    return items[0];
}

const firstNumber = getFirstItem([1, 2, 3]);  // Type: number | undefined
const firstName = getFirstItem(["Alice", "Bob"]);  // Type: string | undefined

console.log("\n=== Generic Function ===");
console.log("First number:", firstNumber);
console.log("First name:", firstName);

// --------------------------------------------
// 6. GENERIC TYPE ALIAS
// --------------------------------------------

// API Response wrapper - works for any data type
type ApiResponse<T> = {
    success: boolean;
    data: T;
    error?: string;
};

// Use it with different types
const userResponse: ApiResponse<User> = {
    success: true,
    data: { id: 1, name: "Alice", email: "alice@example.com" }
};

const numberResponse: ApiResponse<number> = {
    success: true,
    data: 42
};

const errorResponse: ApiResponse<null> = {
    success: false,
    data: null,
    error: "Something went wrong"
};

console.log("\n=== Generic Type Alias ===");
console.log("User response:", userResponse);
console.log("Number response:", numberResponse);
console.log("Error response:", errorResponse);

// --------------------------------------------
// 7. READING GENERICS IN LIBRARIES
// --------------------------------------------

// When you see:
// - useState<T>() in React
// - Observable<T> in RxJS
// - Map<K, V> in JavaScript
// - Set<T> in JavaScript

// T, K, V are just type parameters

const userSet: Set<User> = new Set([
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" }
]);

const idMap: Map<number, User> = new Map([
    [1, { id: 1, name: "Alice", email: "alice@example.com" }],
    [2, { id: 2, name: "Bob", email: "bob@example.com" }]
]);

console.log("\n=== Built-in Generic Collections ===");
console.log("Set size:", userSet.size);
console.log("Map has id 1:", idMap.has(1));
console.log("User from map:", idMap.get(1));

// --------------------------------------------
// 8. GENERIC CONSTRAINTS (READING ONLY)
// --------------------------------------------

// Sometimes you'll see: <T extends Something>
// This means: T must be Something or a subtype

type Container<T extends { id: number }> = {
    items: T[];
    getById: (id: number) => T | undefined;
};

// This works because User has an id
const userContainer: Container<User> = {
    items: [
        { id: 1, name: "Alice", email: "alice@example.com" }
    ],
    getById(id) {
        return this.items.find(item => item.id === id);
    }
};

console.log("\n=== Generic Constraints ===");
console.log("Container items:", userContainer.items);
console.log("Get user 1:", userContainer.getById(1));

// --------------------------------------------
// KEY TAKEAWAYS (FOR READING CODE)
// --------------------------------------------

console.log("\n=== How to Read Generics ===");
console.log("Array<T> → Array of T");
console.log("Promise<T> → Promise that resolves to T");
console.log("Record<K, V> → Object with keys K and values V");
console.log("Partial<T> → T with all fields optional");
console.log("<T extends X> → T must be X or subtype of X");
console.log("\n✅ Generics make types reusable");
console.log("✅ Like function parameters, but for types");
console.log("✅ TypeScript often infers them automatically");
