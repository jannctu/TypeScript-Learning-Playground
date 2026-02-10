// ============================================
// Day 2.1: Literal Union Types
// ============================================

// Literal types = exact string or number values
// Union = combining multiple types with |

// --------------------------------------------
// 1. LOADING STATUS (Most common pattern!)
// --------------------------------------------
type LoadingStatus = "idle" | "loading" | "success" | "error";

type ApiRequest = {
    status: LoadingStatus;
    data?: any;
    error?: string;
};

const request1: ApiRequest = {
    status: "loading"
};

const request2: ApiRequest = {
    status: "success",
    data: { users: ["Alice", "Bob", "Charlie"] }
};

const request3: ApiRequest = {
    status: "error",
    error: "Network error"
};

// --------------------------------------------
// 2. BUTTON STATES
// --------------------------------------------

type ButtonState = "enabled" | "disabled" | "loading";

type Button = {
    label: string;
    state: ButtonState;
    onClick?: () => void;
};

const submitButton: Button = {
    label: "Submit",
    state: "enabled",
};

const disabledButton: Button = {
    label: "Submit",
    state: "disabled",
};

// --------------------------------------------
// 3. THEME MODES
// --------------------------------------------

type ThemeMode = "light" | "dark" | "auto";

type UserPreferences = {
    theme: ThemeMode;
    fontSize: number;
};

const userPrefs: UserPreferences = {
    theme: "dark",
    fontSize: 14
};

// --------------------------------------------
// OUTPUT
// --------------------------------------------

console.log("=== API Requests ===");
console.log("Request 1:", request1);
console.log("Request 2:", request2);
console.log("Request 3:", request3);

console.log("\n=== Button States ===");
console.log("Submit button:", submitButton);
console.log("Disabled button:", disabledButton);

console.log("\n=== User Preferences ===");
console.log("User prefs:", userPrefs);