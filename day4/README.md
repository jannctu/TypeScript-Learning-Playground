# Day 4: Record, Function Types & Generics Basics

Complete your first week by learning the Record utility type, function types, and enough generics to read TypeScript code confidently.

## What You'll Learn

- `Record<K, V>` utility type for mapping keys to values
- Function type syntax and patterns
- Reading and understanding generics in TypeScript
- Common generic types: `Array<T>`, `Promise<T>`, `Partial<T>`
- How to read library code with generics

## Files

This day is split into 3 focused lessons:

1. **day4-1-record.ts** - The `Record<K, V>` utility type
2. **day4-2-function-types.ts** - Function types and signatures
3. **day4-3-generics.ts** - Generics basics (enough to read code)

## How to Run

### Quick Start

Navigate to the day4 folder and compile/run each file:

```bash
cd day4

# File 1: Record utility type
tsc day4-1-record.ts && node day4-1-record.js

# File 2: Function types
tsc day4-2-function-types.ts && node day4-2-function-types.js

# File 3: Generics basics
tsc day4-3-generics.ts && node day4-3-generics.js
```

### Experiment!

Try modifying the code:
- Create your own Record types for different scenarios
- Write function types for common operations
- Read through library code and identify generic types

## Key Concepts

### 1. Record<K, V> (File 1)

Map specific keys to values of the same type:

```typescript
type Status = "idle" | "loading" | "success" | "error";
type StatusMessages = Record<Status, string>;

const messages: StatusMessages = {
    idle: "Waiting...",
    loading: "Loading...",
    success: "Done!",
    error: "Failed!"
};
```

**Real-world use cases:**
- ✅ Configuration objects
- ✅ Lookup tables / dictionaries
- ✅ Role permissions
- ✅ Error messages by code

**When to use:** All keys from a union should map to the same value type

### 2. Function Types (File 2)

Define the shape of functions with parameter and return types:

```typescript
// Basic function type
type MathOperation = (a: number, b: number) => number;

const add: MathOperation = (a, b) => a + b;

// With optional parameters
type Greeter = (name: string, greeting?: string) => string;

// As callbacks
function filter(items: number[], predicate: (item: number) => boolean) {
    return items.filter(predicate);
}
```

**Real-world use cases:**
- ✅ Callback functions
- ✅ Event handlers
- ✅ Array methods (map, filter, reduce)
- ✅ API request handlers

### 3. Generics Basics (File 3)

Type parameters that make types reusable:

```typescript
// Reading generics
Array<number>  // Array of numbers
Promise<User>  // Promise that resolves to User
Record<string, number>  // Object with string keys, number values

// Generic function
function getFirst<T>(items: T[]): T | undefined {
    return items[0];
}

// Generic type alias
type ApiResponse<T> = {
    success: boolean;
    data: T;
};
```

**Common generic types you'll see:**
- `Array<T>` or `T[]` - Array of T
- `Promise<T>` - Promise resolving to T
- `Partial<T>` - T with optional fields
- `Pick<T, K>` - Subset of T
- `Record<K, V>` - Map keys to values

**You don't need to write generics yet!** Just understand how to read them.

## 🎉 First Week Complete!

You've now covered all the essential TypeScript concepts for the first week:

✅ type vs interface (Day 1)  
✅ Optional fields `?` and `null | undefined` (Day 1)  
✅ Union types `"idle" | "loading" | ...` (Day 2)  
✅ Utility types: `Partial`, `Pick`, `Omit`, `Record` (Day 3 & 4)  
✅ Function types (Day 4)  
✅ Generics basics - reading code (Day 4)  

**Next steps:**
- Practice using these concepts in real projects
- Move on to Week 2 topics (if planned)
- Review any concepts that need reinforcement

## Quick Reference

```typescript
// Record
type Config = Record<Environment, Settings>;

// Function types
type Handler = (event: Event) => void;

// Generics (reading)
const users: Array<User> = [];
const promise: Promise<number> = fetchData();
```

## Tips

1. **Record** is great for config objects and lookup tables
2. **Function types** help ensure callbacks match expected signatures
3. **Generics** make you more productive reading library code
4. Don't worry about writing complex generics yet - focus on reading them!
