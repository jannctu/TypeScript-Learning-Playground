// --------------------------------------------
// 1. REQUEST STATES WITH TYPE TAGS
// --------------------------------------------


type IdleState = {
    type: "idle";
}

type LoadingState = {
    type: "loading";
    progress: number; // 0 to 100
};

type SuccessState = {
    type: "success";
    data: any;
};
type ErrorState = {
    type: "error";
    errorMessage: string;
};

type RequestState = IdleState | LoadingState | SuccessState | ErrorState;

const state1: RequestState = {
    type: "idle"
};

const state2: RequestState = {
    type: "loading",
    progress: 65
};

const state3: RequestState = {
    type: "success",
    data: { users: ["Alice", "Bob", "Charlie"] }
};

const state4: RequestState = {
    type: "error",
    errorMessage: "Failed to fetch data"
};

// --------------------------------------------
// 2. HANDLING DIFFERENT STATES
// --------------------------------------------

function handleRequestState(state: RequestState): string {
    switch (state.type) {
        case "idle":
            return "Request is idle.";
        case "loading":
            return `Request is loading... ${state.progress}% completed.`;
        case "success":
            return `Request succeeded with data: ${JSON.stringify(state.data)}`;
        case "error":
            return `Request failed with error: ${state.errorMessage}`;
    }

    const exhaustiveCheck: never = state;
    return exhaustiveCheck;
}

// --------------------------------------------
// 3. FORM VALIDATION EXAMPLE
// --------------------------------------------

type ValidationSuccess = {
    valid: true;
    data: Record<string, any>;
};

type ValidationError = {
    valid: false;
    errors: string[];
};

type ValidationResult = ValidationSuccess | ValidationError;

function validateForm(email: string, password: string): ValidationResult {
    const errors: string[] = [];
    
    if (!email || email.indexOf("@") === -1) {
        errors.push("Invalid email address.");
    }
    if (password.length < 6) {
        errors.push("Password must be at least 6 characters long.");
    }
    
    if (errors.length > 0) {
        return {
            valid: false,
            errors
        };
    } 

    return {
        valid: true,
        data: { email, password }
    };
}

function handleValidation(result: ValidationResult): string {
    if (result.valid === true) {
        return `Form is valid with data: ${JSON.stringify(result.data)}`;
    } else {
        return `Form is invalid with errors: ${result.errors.join(", ")}`;
    }
}

// --------------------------------------------
// OUTPUT
// --------------------------------------------

console.log("=== Request States ===");
console.log(handleRequestState(state1));
console.log(handleRequestState(state2));
console.log(handleRequestState(state3));

console.log("\n=== Form Validation ===");
const validForm = validateForm("user@example.com", "password123");
const validOutput = handleValidation(validForm);
console.log(validOutput);

const invalidForm = validateForm("", "123");
const invalidOutput = handleValidation(invalidForm);
console.log(invalidOutput);