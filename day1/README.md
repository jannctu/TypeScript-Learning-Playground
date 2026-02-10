# Day 1: TypeScript Basics - Types and Interfaces

Learn the fundamentals of TypeScript type system including type annotations, interfaces, and optional properties.

## What You'll Learn

- Type annotations for objects
- Creating custom types with `type`
- Creating interfaces with `interface`
- Optional properties (`?`)
- Union types (`|`)
- Null handling

## Files

- `day1.ts` - TypeScript source code with type definitions
- `day1.js` - Compiled JavaScript output

## How to Run

### Step 1: View the TypeScript Code

Open `day1.ts` in VS Code to see the TypeScript examples:

```typescript
type Order = {
    id: string;
    status: "paid " | "unpaid";
    note?: string;
};

const order: Order = {
    id: "ORD-1",
    status: "paid "
};
```

### Step 2: Compile TypeScript to JavaScript

If you want to compile the TypeScript file yourself:

```bash
# Navigate to the day1 folder
cd day1

# Compile TypeScript file
tsc day1.ts
```

This will generate/update `day1.js`.

### Step 3: Run the JavaScript File

```bash
node day1.js
```

**Note:** The current code doesn't produce output. To see the values, add console.log statements:

```typescript
console.log(order);
console.log(profile1);
console.log(profile2);
```

Then recompile and run again.

### Alternative: Run TypeScript Directly

You can also run TypeScript files directly using `ts-node` (requires installation):

```bash
# Install ts-node globally
npm install -g ts-node

# Run TypeScript file directly
ts-node day1.ts
```

## Key Concepts Covered

### 1. Type Aliases
Define custom types using the `type` keyword:
```typescript
type Order = {
    id: string;
    status: "paid " | "unpaid";
};
```

### 2. Interfaces
Define object shapes using `interface`:
```typescript
interface OrderI {
    id: string;
    status: "paid " | "unpaid";
};
```

### 3. Optional Properties
Use `?` to make properties optional:
```typescript
type Profile = {
    name: string;
    email?: string;  // optional
};
```

### 4. Union Types
Allow multiple types using `|`:
```typescript
phone: string | null;  // can be string or null
status: "paid" | "unpaid";  // literal type union
```

## Exercise

Try modifying the code:
1. Add a new property to the `Order` type
2. Create a new profile with different values
3. Add console.log statements to see the output
4. Try removing required properties to see TypeScript errors

## Next Steps

After completing Day 1, move on to Day 2 for more advanced TypeScript concepts!
