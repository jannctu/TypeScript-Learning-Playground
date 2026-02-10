// --------------------------------------------
// 1. TYPE GUARDS WITH 'typeof'
// --------------------------------------------

function formatValue(value: string | number | boolean): string {
    if (typeof value === "string") {
        return `String value: ${value.toUpperCase()}`;
    } else if (typeof value === "number") {
        return `Number value: ${value.toFixed(2)}`;
    } else if (typeof value === "boolean") {
        return `Boolean value: ${value ? "True" : "False"}`;
    } else {
        return "Unknown type";
    }
}

function processInput(input: string | number | boolean) : string {
    if (typeof input === "string") {
        return `You entered the string: "${input}" with length ${input.length}.`;
    } else if (typeof input === "number") {
        return `You entered the number: ${input}, its square is ${input * input}.`;
    } else if (typeof input === "boolean") {
        return `You entered the boolean: ${input}, which is ${input ? "truthy" : "falsy"}.`;
    } else {
        return "Invalid input type.";
    }
}

// --------------------------------------------
// 2. TYPE GUARDS WITH 'instanceof'
// --------------------------------------------
 class ApiError extends Error {
    statusCode: number;

    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
        this.name = "ApiError";
    }
}

function handleError(error: Error | ApiError): string {
    if (error instanceof ApiError) {
        return `API Error: ${error.message} (Status Code: ${error.statusCode})`;
    } else {
        return `General Error: ${error.message}`;
    }
}

// --------------------------------------------
// 3. TYPE GUARDS WITH 'in' OPERATOR
// --------------------------------------------

type Dog = {
    name: string;
    breed: string;
    bark: () => void;
};

type Cat = {
    name: string;
    breed: string;
    meow: () => void;
};

type Pet = Dog | Cat;

function makeSound(pet: Pet): string {
    if ("bark" in pet) {
        pet.bark();
        return `${pet.name} says: Woof!`;
    } else if ("meow" in pet) {
        pet.meow();
        return `${pet.name} says: Meow!`;
    } else {
        return "Unknown pet sound.";
    }
}

// --------------------------------------------
// 4. CUSTOM TYPE GUARD FUNCTIONS
// --------------------------------------------

type SuccessResponse = {
    success: true;
    data: any;
};

type ErrorResponse = {
    success: false;
    error: string;
};

type ApiResponse = SuccessResponse | ErrorResponse;

function isSuccessResponse(response: ApiResponse): response is SuccessResponse {
    return response.success === true;
}

function isErrorResponse(response: ApiResponse): response is ErrorResponse {
    return response.success === false;
}

function processResponse(response: ApiResponse): string {
    if (isSuccessResponse(response)) {
        return `Data received: ${JSON.stringify(response.data)}`;
    } else if (isErrorResponse(response)) {
        return `Error occurred: ${response.error}`;
    } else {
        return "Unknown response type.";
    }
}

// --------------------------------------------
// 5. TRUTHINESS NARROWING
// --------------------------------------------

function greetUser(name: string | null | undefined): string {
    if (name) {
        return `Hello, ${name}!`;
    } else {
        return "Hello, Guest!";
    }
}

function getLength(value: string | null | undefined): number {
    if (value) {
        return value.length;
    } else {
        return 0;
    }
}   

// --------------------------------------------
// OUTPUT
// --------------------------------------------
console.log(formatValue("hello"));
console.log(formatValue(42));
console.log(formatValue(true));

console.log(processInput("TypeScript"));
console.log(processInput(7));
console.log(processInput(false));

const generalError = new Error("Something went wrong");
const apiError = new ApiError("Not Found", 404);

console.log(handleError(generalError));
console.log(handleError(apiError));

const dog: Dog = {
    name: "Buddy",
    breed: "Golden Retriever",
    bark: () => console.log("Woof!")
};

const cat: Cat = {
    name: "Whiskers",
    breed: "Siamese",
    meow: () => console.log("Meow!")
};

console.log(makeSound(dog));
console.log(makeSound(cat));

const successResponse: ApiResponse = {
    success: true,
    data: { id: 1, message: "Operation successful" }
};

const errorResponse: ApiResponse = {
    success: false,
    error: "Operation failed"
};

console.log(processResponse(successResponse));
console.log(processResponse(errorResponse));

console.log(greetUser("Alice"));
console.log(greetUser(null));

console.log(getLength("Hello, World!"));
console.log(getLength(undefined));
console.log(getLength(null));