# Day 2: Literal Union Types & Type Guards

Learn how to use literal unions and type guards to handle different states and types safely in your code.

## What You'll Learn

- Literal union types (`"idle" | "loading" | ...`)
- Discriminated unions (tagged unions)
- Type narrowing with type guards
- Using `typeof`, `instanceof`, and `in` operators
- Custom type guard functions

## Files

This day is split into 3 focused lessons:

1. **day2-1-literal-unions.ts** - Basic literal union types
2. **day2-2-discriminated-unions.ts** - Discriminated unions with type tags
3. **day2-3-type-guards.ts** - Type guards and narrowing techniques

## How to Run

### Quick Start

Navigate to the day2 folder and compile/run each file:

```bash
cd day2

# File 1: Literal Unions
tsc day2-1-literal-unions.ts && node day2-1-literal-unions.js

# File 2: Discriminated Unions
tsc day2-2-discriminated-unions.ts && node day2-2-discriminated-unions.js

# File 3: Type Guards
tsc day2-3-type-guards.ts && node day2-3-type-guards.js
```

**Note:** A `tsconfig.json` file is provided in the root directory with proper ES2020 settings to ensure all TypeScript features work correctly.

### Experiment!

Try modifying the code:
- Add new states to the union types
- Create your own discriminated unions
- Write custom type guard functions

## Key Concepts

### 1. Literal Union Types (File 1)

Use exact string values as types:

```typescript
type LoadingStatus = "idle" | "loading" | "success" | "error";

const status: LoadingStatus = "loading"; // ✅ OK
const bad: LoadingStatus = "pending";    // ❌ Error!
```

**Real-world use:** API loading states, button states, theme modes

### 2. Discriminated Unions (File 2)

Use a common "tag" field to distinguish types:

```typescript
type IdleState = { type: "idle" };
type LoadingState = { type: "loading"; progress: number };

type State = IdleState | LoadingState;

function handle(state: State) {
    if (state.type === "loading") {
        // TypeScript knows 'progress' exists here!
        console.log(state.progress);
    }
}
```

**Real-world use:** Redux actions, form validation results, API responses

### 3. Type Guards (File 3)

Help TypeScript narrow down types:

```typescript
// typeof - for primitives
if (typeof value === "string") { /* value is string */ }

// instanceof - for classes
if (error instanceof ApiError) { /* error is ApiError */ }

// in - for object properties
if ("bark" in pet) { /* pet is Dog */ }

// custom - your own logic
function isSuccess(r: Response): r is Success {
    return r.success === true;
}
```

**Real-world use:** Error handling, processing different input types, polymorphic functions

## Common Patterns in Frontend

### Loading States
```typescript
type LoadingStatus = "idle" | "loading" | "success" | "error";
```
You'll see this EVERYWHERE in React/Vue/Angular apps!

### Form Validation
```typescript
type ValidationResult = 
    | { valid: true; data: FormData }
    | { valid: false; errors: string[] };
```

### API Responses
```typescript
type ApiResponse<T> = 
    | { success: true; data: T }
    | { success: false; error: string };
```

## Exercises

1. **Create a Traffic Light type** with states "red", "yellow", "green"
2. **Create a Payment Status** discriminated union with:
   - Pending (no extra data)
   - Processing (transactionId: string)
   - Completed (transactionId: string, amount: number)
   - Failed (error: string)
3. **Write a type guard** function `isString` that checks if a value is a string

## Why This Matters

Type guards and discriminated unions are ESSENTIAL for:
- ✅ Handling loading/error states safely
- ✅ Processing API responses
- ✅ Form validation
- ✅ Redux/Zustand action handlers
- ✅ Event handlers with different event types

You'll see these patterns in every TypeScript codebase!

## Tips & Common Issues

### Type Narrowing Best Practices
- Use strict equality (`===`) instead of truthy checks when working with discriminated unions
- Example: `if (result.valid === true)` instead of `if (result.valid)` for better type narrowing

### Compilation Issues
- If you get "Property 'includes' does not exist", make sure you have a `tsconfig.json` with target set to ES2015 or later
- Alternative: Use `indexOf() !== -1` instead of `includes()` for broader compatibility

### Working with Optional Properties
- Make properties optional with `?` when they may not always be present
- Example: `onClick?: () => void`

## Next Steps

After Day 2, move on to **Day 3: Utility Types** to learn about `Partial`, `Pick`, and `Omit`!
