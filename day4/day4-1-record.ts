// ============================================
// Day 4.1: Record<K, V> Utility Type
// ============================================

// --------------------------------------------
// 1. BASIC RECORD EXAMPLE
// --------------------------------------------

type StatusMessages1 = {
    idle: string;
    loading: string;
    success: string;
    error: string;
};

// Use Record for cleaner code:
type LoadingStatus = "idle" | "loading" | "success" | "error";
type StatusMessages = Record<LoadingStatus, string>;

const messages: StatusMessages = {
    idle: "Waiting to start",
    loading: "Loading data...",
    success: "Data loaded successfully!",
    error: "Failed to load data"
};

console.log("=== Status Messages ===");
console.log(messages);

// --------------------------------------------
// 2. USER ROLES & PERMISSIONS
// --------------------------------------------

type UserRole = "admin" | "editor" | "viewer";

type RolePermissions = Record<UserRole, string[]>;

const permissions: RolePermissions = {
    admin: ["create", "read", "update", "delete", "manage_users"],
    editor: ["create", "read", "update"],
    viewer: ["read"]
};

function canUserDelete(role: UserRole): boolean {
    return permissions[role].includes("delete");
}

console.log("\n=== Role Permissions ===");
console.log("Admin can delete:", canUserDelete("admin"));
console.log("Editor can delete:", canUserDelete("editor"));
console.log("Viewer can delete:", canUserDelete("viewer"));

// --------------------------------------------
// 3. CONFIGURATION / SETTINGS
// --------------------------------------------

type Environment = "dev" | "staging" | "prod";

type Config = {
    apiUrl: string;
    debug: boolean;
    cacheTimeout: number;
};

type EnvironmentConfig = Record<Environment, Config>;

const envConfig: EnvironmentConfig = {
    dev: {
        apiUrl: "http://localhost:3000",
        debug: true,
        cacheTimeout: 0
    },
    staging: {
        apiUrl: "https://staging-api.example.com",
        debug: true,
        cacheTimeout: 300
    },
    prod: {
        apiUrl: "https://api.example.com",
        debug: false,
        cacheTimeout: 3600
    }
};

console.log("\n=== Environment Config ===");
console.log("Dev config:", envConfig.dev);
console.log("Prod config:", envConfig.prod);

// --------------------------------------------
// 4. DICTIONARY / MAP PATTERN
// --------------------------------------------

type UserCache = Record<string, { name: string; lastSeen: Date }>;

const cache: UserCache = {
    "user_1": { name: "Alice", lastSeen: new Date("2026-02-14T10:00:00") },
    "user_2": { name: "Bob", lastSeen: new Date("2026-02-14T11:30:00") },
    "user_3": { name: "Charlie", lastSeen: new Date("2026-02-14T09:15:00") }
};

console.log("\n=== User Cache ===");
console.log(cache);

// Dynamic access
const userId = "user_2";
console.log(`User ${userId}:`, cache[userId]);

// --------------------------------------------
// 5. FORM FIELD ERRORS
// --------------------------------------------

type FormFields = "username" | "email" | "password";

type FormErrors = Record<FormFields, string | null>;

const errors: FormErrors = {
    username: null,
    email: "Invalid email format",
    password: "Password must be at least 8 characters"
};

function hasErrors(errors: FormErrors): boolean {
    return Object.values(errors).some(error => error !== null);
}

console.log("\n=== Form Errors ===");
console.log("Errors:", errors);
console.log("Has errors:", hasErrors(errors));

// --------------------------------------------
// 6. RECORD WITH NUMBER KEYS
// --------------------------------------------

type HttpStatusCode = 200 | 400 | 404 | 500;

type StatusCodeMessages = Record<HttpStatusCode, string>;

const statusMessages: StatusCodeMessages = {
    200: "OK",
    400: "Bad Request",
    404: "Not Found",
    500: "Internal Server Error"
};

console.log("\n=== HTTP Status Messages ===");
console.log("Status 404 means:", statusMessages[404]);

// --------------------------------------------
// 7. COMBINING RECORD WITH OTHER UTILITIES
// --------------------------------------------

type Product = {
    id: string;
    name: string;
    price: number;
    inStock: boolean;
};

// Record of products by ID, but make them partial for updates
type ProductUpdates = Record<string, Partial<Product>>;

const updates: ProductUpdates = {
    "prod_1": { price: 99.99 },
    "prod_2": { inStock: false },
    "prod_3": { name: "Updated Product Name", price: 149.99 }
};

console.log("\n=== Product Updates ===");
console.log(updates);

// --------------------------------------------
// KEY TAKEAWAYS
// --------------------------------------------

console.log("\n=== When to use Record<K, V> ===");
console.log("✅ Need to map specific keys to values");
console.log("✅ All keys should have the same value type");
console.log("✅ Creating dictionaries, configs, or lookup tables");
console.log("✅ Keys are from a union type or string/number");
