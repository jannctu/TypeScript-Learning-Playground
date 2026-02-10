# Day 3: Utility Types Part 1 - Partial, Pick, Omit

Master TypeScript's most commonly used utility types for transforming existing types.

## What You'll Learn

- `Partial<T>` - Make all properties optional
- `Pick<T, K>` - Select specific properties
- `Omit<T, K>` - Exclude specific properties
- Common patterns: DTOs, updates, forms, API responses
- Combining utility types

## Files

This day is split into 2 focused lessons:

1. **day3-1-partial.ts** - The `Partial<T>` utility type
2. **day3-2-pick-omit.ts** - The `Pick<T, K>` and `Omit<T, K>` utility types

## How to Run

### Quick Start

Navigate to the day3 folder and compile/run each file individually:

```bash
cd day3

# File 1: Partial utility type
tsc day3-1-partial.ts && node day3-1-partial.js

# File 2: Pick and Omit utility types  
tsc day3-2-pick-omit.ts && node day3-2-pick-omit.js
```

### Experiment!

Try modifying the code:
- Create your own types and apply utility types to them
- Combine utility types (e.g., `Partial<Pick<T, K>>`)
- Build DTOs for your own API endpoints

## Key Concepts

### 1. Partial<T> (File 1)

Makes ALL properties of a type optional:

```typescript
type User = {
    id: string;
    name: string;
    email: string;
};

// All fields are now optional
type PartialUser = Partial<User>;
// equivalent to:
// {
//     id?: string;
//     name?: string;
//     email?: string;
// }
```

**Real-world use cases:**
- ✅ Update/PATCH operations
- ✅ Form state management
- ✅ Configuration overrides
- ✅ Partial data loading

### 2. Pick<T, K> (File 2)

Select ONLY specific properties from a type:

```typescript
type User = {
    id: string;
    username: string;
    email: string;
    password: string;
};

// Pick only safe properties
type PublicUser = Pick<User, "id" | "username">;
// Result: { id: string; username: string; }
```

**When to use:** Need only a FEW properties (whitelist approach)

**Real-world use cases:**
- ✅ Public API responses (hide sensitive data)
- ✅ Form submissions (select only needed fields)
- ✅ Minimal DTOs for list views
- ✅ Authentication credentials

### 3. Omit<T, K> (File 2)

Exclude SPECIFIC properties from a type:

```typescript
type User = {
    id: string;
    username: string;
    email: string;
    password: string;
};

// Omit sensitive field
type SafeUser = Omit<User, "password">;
// Result: { id: string; username: string; email: string; }
```

**When to use:** Need MOST properties except a few (blacklist approach)

**Real-world use cases:**
- ✅ Remove sensitive fields (passwords, tokens)
- ✅ Create input for new records (omit auto-generated fields like id, createdAt)
- ✅ API responses (hide internal fields)

## Pick vs Omit - Quick Decision Guide

**Use Pick when:**
- ❓ You need only 2-3 properties from a type with 10+ properties
- ❓ Creating a minimal DTO

**Use Omit when:**
- ❓ You need most properties but want to exclude 1-2
- ❓ Removing sensitive/auto-generated fields

## Common Patterns in Frontend

### Pattern 1: Update Functions
```typescript
function updateUser(id: string, updates: Partial<User>): User {
    // Only update provided fields
    return { ...existingUser, ...updates };
}

updateUser("1", { email: "new@example.com" });  // Only update email
```

### Pattern 2: Create DTOs
```typescript
type User = {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
};

// Omit auto-generated fields for creation
type CreateUserDTO = Omit<User, "id" | "createdAt">;
```

### Pattern 3: Public API Responses
```typescript
type User = {
    id: string;
    username: string;
    password: string;  // sensitive!
    email: string;
};

// Remove password from responses
type UserResponse = Omit<User, "password">;
```

### Pattern 4: Form State
```typescript
type FormData = { /* ... */ };

// Start with empty form
let formState: Partial<FormData> = {};

// Fill fields one by one
formState.username = "john";
formState.email = "john@example.com";
```

### Pattern 5: Combining Utility Types
```typescript
// Partial + Omit = Optional updates without id
type UpdateDTO = Partial<Omit<User, "id">>;

const update: UpdateDTO = {
    name: "New Name"  // Only what changed, id excluded
};
```

## Exercises

1. **Create DTOs** for a blog post with these fields:
   - id, title, content, authorId, createdAt, updatedAt
   - Make: CreatePostDTO, UpdatePostDTO, PostListItemDTO

2. **Build an update function** that:
   - Takes an id and `Partial<Product>`
   - Updates only the provided fields
   - Returns the updated product

3. **Create a PublicProfile type** from:
   ```typescript
   type PrivateProfile = {
       id: string;
       username: string;
       email: string;
       password: string;
       phoneNumber: string;
       internalNotes: string;
   };
   ```
   Remove password and internalNotes.

4. **Combine utility types**:
   - Create `type UpdateWithoutId<T> = Partial<Omit<T, "id">>`
   - Use it with different types

## Why This Matters

These utility types are EVERYWHERE in real codebases:

- ✅ Every API endpoint uses DTOs
- ✅ Forms use `Partial` for state
- ✅ Updates/PATCH use `Partial<Omit<T, "id">>`
- ✅ Public responses use `Omit` to hide sensitive data
- ✅ List views use `Pick` for minimal data

**You'll use these DAILY in frontend development!**

## Tips & Best Practices

### Compilation
- **Always use `tsconfig.json`**: Run `tsc` from project root, not `tsc filename.ts`
- Running `tsc filename.ts` bypasses your config and may include unwanted DOM types
- Use `tsc --project ..` when compiling from subdirectories

### Avoiding Name Conflicts
- Avoid type names that conflict with built-in types (e.g., use `RegistrationForm` instead of `FormData`)
- Built-in browser types: `FormData`, `Request`, `Response`, `Event`, etc.

### Naming Conventions
- DTOs: `CreateUserDTO`, `UpdateUserDTO`, `UserResponseDTO`
- Public types: `PublicUser`, `SafeUser`, `UserView`
- Input types: `UserInput`, `CreateUserInput`

### Type Safety
```typescript
// ✅ Good - explicit about what's optional
type UpdateUserDTO = Partial<Omit<User, "id">>;

// ❌ Avoid - less clear
type UpdateUser = Partial<User>;  // Can update id? Unclear!
```

### Performance Tip
These utility types have ZERO runtime cost - they're purely compile-time transformations!

## Next Steps

After Day 3, move on to **Day 4: Record & Function Types** to learn about `Record<K, V>` and typing functions!
