// ============================================
// Day 3.1: Partial<T> Utility Type
// ============================================

// Partial<T> makes ALL properties of a type optional
// Useful for updates, patches, and partial data

// --------------------------------------------
// 1. BASIC PARTIAL EXAMPLE
// --------------------------------------------

type User = {
    id: string;
    name: string;
    email: string;
    age: number;
};

// Without Partial - must provide all fields
const fullUser: User = {
    id: "1",
    name: "Alice",
    email: "alice@example.com",
    age: 25
};

// With Partial - all fields are optional
const partialUser: Partial<User> = {
    name: "Bob"  // Only name, other fields optional
};

const anotherPartialUser: Partial<User> = {
    email: "charlie@example.com",
    age: 30
};

// --------------------------------------------
// 2. UPDATE FUNCTION PATTERN (Very Common!)
// --------------------------------------------

// Store users in memory
const users: User[] = [
    { id: "1", name: "Alice", email: "alice@example.com", age: 25 },
    { id: "2", name: "Bob", email: "bob@example.com", age: 30 }
];

// Update function accepts partial data
function updateUser(id: string, updates: Partial<User>): User | undefined {
    const userIndex = users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
        return undefined;
    }
    
    // Merge existing user with updates
    users[userIndex] = { ...users[userIndex], ...updates };
    return users[userIndex];
}

// Usage - only update specific fields
console.log("=== Before updates ===");
console.log(users);

updateUser("1", { age: 26 });  // Only update age
updateUser("2", { name: "Robert", email: "robert@example.com" });  // Update name and email

console.log("\n=== After updates ===");
console.log(users);

// --------------------------------------------
// 3. FORM STATE PATTERN
// --------------------------------------------

type RegistrationForm = {
    username: string;
    password: string;
    email: string;
    agreeToTerms: boolean;
};

// Form starts empty, fields filled one by one
let formState: Partial<RegistrationForm> = {};

// Simulate user filling form
formState.username = "john_doe";
formState.email = "john@example.com";
// password and agreeToTerms still undefined

console.log("\n=== Form State (partial) ===");
console.log(formState);

// Validation function - check if form is complete
function isFormComplete(form: Partial<RegistrationForm>): form is RegistrationForm {
    return !!(
        form.username &&
        form.password &&
        form.email &&
        form.agreeToTerms !== undefined
    );
}

console.log("Is form complete?", isFormComplete(formState));  // false

// Complete the form
formState.password = "securepass123";
formState.agreeToTerms = true;

console.log("Is form complete now?", isFormComplete(formState));  // true

// --------------------------------------------
// 4. API PATCH REQUEST PATTERN
// --------------------------------------------

type Product = {
    id: string;
    name: string;
    price: number;
    category: string;
    inStock: boolean;
};

const products: Product[] = [
    { id: "1", name: "Laptop", price: 999, category: "Electronics", inStock: true },
    { id: "2", name: "Mouse", price: 25, category: "Electronics", inStock: false }
];

// PATCH endpoint - accepts partial updates
function patchProduct(id: string, patch: Partial<Product>): Product | null {
    const product = products.find(p => p.id === id);
    
    if (!product) {
        return null;
    }
    
    // Apply patch
    Object.assign(product, patch);
    return product;
}

console.log("\n=== Before PATCH ===");
console.log(products[1]);

// Only update what changed
patchProduct("2", { inStock: true, price: 20 });

console.log("\n=== After PATCH ===");
console.log(products[1]);

// --------------------------------------------
// 5. CONFIG OVERRIDE PATTERN
// --------------------------------------------

type AppConfig = {
    apiUrl: string;
    timeout: number;
    retries: number;
    debugMode: boolean;
};

// Default config
const defaultConfig: AppConfig = {
    apiUrl: "https://api.example.com",
    timeout: 5000,
    retries: 3,
    debugMode: false
};

// Allow partial overrides
function createConfig(overrides: Partial<AppConfig> = {}): AppConfig {
    return { ...defaultConfig, ...overrides };
}

// Use defaults
const prodConfig = createConfig();
console.log("\n=== Production Config ===");
console.log(prodConfig);

// Override specific values for development
const devConfig = createConfig({
    debugMode: true,
    timeout: 10000
});
console.log("\n=== Development Config ===");
console.log(devConfig);

// --------------------------------------------
// 6. REAL-WORLD: USER PROFILE UPDATE
// --------------------------------------------

type UserProfile = {
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    bio: string;
    avatar: string;
};

const currentProfile: UserProfile = {
    username: "jane_dev",
    email: "jane@example.com",
    firstName: "Jane",
    lastName: "Doe",
    bio: "Software developer",
    avatar: "https://example.com/avatar.jpg"
};

// API function for profile updates
async function updateProfile(updates: Partial<UserProfile>): Promise<UserProfile> {
    // Simulate API call
    console.log("\n=== Updating profile with: ===");
    console.log(updates);
    
    // Return merged profile
    return { ...currentProfile, ...updates };
}

// Usage - only send changed fields
updateProfile({
    bio: "Senior Software Developer",
    avatar: "https://example.com/new-avatar.jpg"
}).then(updated => {
    console.log("\n=== Updated Profile ===");
    console.log(updated);
});

// --------------------------------------------
// KEY TAKEAWAYS
// --------------------------------------------

console.log("\n=== Key Takeaways ===");
console.log("1. Partial<T> makes all properties optional");
console.log("2. Perfect for update/patch operations");
console.log("3. Common in form handling and config overrides");
console.log("4. Use with spread operator {...} to merge objects");
