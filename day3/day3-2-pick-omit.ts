// ============================================
// Day 3.2: Pick<T, K> and Omit<T, K>
// ============================================

// Pick<T, K> - Select specific properties from a type
// Omit<T, K> - Exclude specific properties from a type

// --------------------------------------------
// 1. PICK - SELECT PROPERTIES
// --------------------------------------------

type User = {
    id: string;
    username: string;
    email: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
};

// Pick only safe properties for public display
type PublicUser = Pick<User, "id" | "username">;

const publicUser: PublicUser = {
    id: "1",
    username: "john_doe"
    // Can't include password, email, etc.
};

console.log("=== Public User (Pick) ===");
console.log(publicUser);

// Pick properties for login
type LoginCredentials = Pick<User, "email" | "password">;

const loginData: LoginCredentials = {
    email: "john@example.com",
    password: "secret123"
};

console.log("\n=== Login Credentials (Pick) ===");
console.log(loginData);

// --------------------------------------------
// 2. OMIT - EXCLUDE PROPERTIES
// --------------------------------------------

// Omit sensitive fields for API response
type UserResponse = Omit<User, "password">;

const userResponse: UserResponse = {
    id: "1",
    username: "jane_doe",
    email: "jane@example.com",
    createdAt: new Date(),
    updatedAt: new Date()
    // password is excluded
};

console.log("\n=== User Response (Omit password) ===");
console.log(userResponse);

// Omit timestamps for creation
type CreateUserInput = Omit<User, "id" | "createdAt" | "updatedAt">;

const newUser: CreateUserInput = {
    username: "new_user",
    email: "newuser@example.com",
    password: "pass123"
    // id, createdAt, updatedAt added by database
};

console.log("\n=== Create User Input (Omit auto-generated fields) ===");
console.log(newUser);

// --------------------------------------------
// 3. PICK VS OMIT - WHEN TO USE WHICH?
// --------------------------------------------

type Product = {
    id: string;
    name: string;
    description: string;
    price: number;
    cost: number;
    stock: number;
    category: string;
    isActive: boolean;
};

// Pick: When you need FEWER properties (whitelist)
type ProductCard = Pick<Product, "id" | "name" | "price" | "category">;

const productCard: ProductCard = {
    id: "1",
    name: "Laptop",
    price: 999,
    category: "Electronics"
};

// Omit: When you need MOST properties except a few (blacklist)
type PublicProduct = Omit<Product, "cost">;  // Hide internal cost

const publicProduct: PublicProduct = {
    id: "1",
    name: "Laptop",
    description: "High-performance laptop",
    price: 999,
    stock: 10,
    category: "Electronics",
    isActive: true
    // cost is hidden
};

console.log("\n=== Product Card (Pick 4 fields) ===");
console.log(productCard);

console.log("\n=== Public Product (Omit 1 field) ===");
console.log(publicProduct);

// --------------------------------------------
// 4. API DTO PATTERNS (Very Common!)
// --------------------------------------------

type Article = {
    id: string;
    title: string;
    content: string;
    authorId: string;
    publishedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
};

// DTO for creating articles
type CreateArticleDTO = Omit<Article, "id" | "createdAt" | "updatedAt">;

// DTO for listing articles (minimal data)
type ArticleListItemDTO = Pick<Article, "id" | "title" | "authorId" | "publishedAt">;

// DTO for updating articles
type UpdateArticleDTO = Pick<Article, "title" | "content">;

const createArticle: CreateArticleDTO = {
    title: "TypeScript Utility Types",
    content: "A comprehensive guide...",
    authorId: "author-1",
    publishedAt: null
};

const articleListItem: ArticleListItemDTO = {
    id: "1",
    title: "TypeScript Utility Types",
    authorId: "author-1",
    publishedAt: new Date()
};

const updateArticle: UpdateArticleDTO = {
    title: "Updated Title",
    content: "Updated content..."
};

console.log("\n=== Article DTOs ===");
console.log("Create:", createArticle);
console.log("List Item:", articleListItem);
console.log("Update:", updateArticle);

// --------------------------------------------
// 5. COMBINING WITH PARTIAL
// --------------------------------------------

// Common pattern: Partial + Omit for update DTOs
type UpdateUserDTO = Partial<Omit<User, "id" | "createdAt">>;

const userUpdate: UpdateUserDTO = {
    username: "new_username"
    // All fields optional except id and createdAt which are excluded
};

console.log("\n=== Update User DTO (Partial + Omit) ===");
console.log(userUpdate);

// --------------------------------------------
// 6. FORM HANDLING PATTERN
// --------------------------------------------

type FormField = {
    id: string;
    name: string;
    value: string;
    error: string | null;
    touched: boolean;
    dirty: boolean;
};

// Pick only user-facing properties
type FormFieldView = Pick<FormField, "name" | "value" | "error">;

// Omit internal state for initial data
type FormFieldInput = Omit<FormField, "error" | "touched" | "dirty">;

const fieldView: FormFieldView = {
    name: "email",
    value: "test@example.com",
    error: null
};

const fieldInput: FormFieldInput = {
    id: "email-field",
    name: "email",
    value: ""
};

console.log("\n=== Form Field Types ===");
console.log("View:", fieldView);
console.log("Input:", fieldInput);

// --------------------------------------------
// 7. REAL-WORLD: AUTH TOKEN
// --------------------------------------------

type TokenPayload = {
    userId: string;
    username: string;
    email: string;
    role: string;
    permissions: string[];
    issuedAt: number;
    expiresAt: number;
};

// For JWT generation - include everything
type JWTPayload = TokenPayload;

// For client-side display - exclude sensitive timing
type ClientToken = Omit<TokenPayload, "issuedAt" | "expiresAt">;

// For authorization checks - only need these
type AuthCheck = Pick<TokenPayload, "userId" | "role" | "permissions">;

const jwtPayload: JWTPayload = {
    userId: "user-123",
    username: "john_doe",
    email: "john@example.com",
    role: "admin",
    permissions: ["read", "write", "delete"],
    issuedAt: Date.now(),
    expiresAt: Date.now() + 3600000
};

const clientToken: ClientToken = {
    userId: "user-123",
    username: "john_doe",
    email: "john@example.com",
    role: "admin",
    permissions: ["read", "write", "delete"]
};

const authCheck: AuthCheck = {
    userId: "user-123",
    role: "admin",
    permissions: ["read", "write", "delete"]
};

console.log("\n=== Token Types ===");
console.log("JWT:", jwtPayload);
console.log("Client:", clientToken);
console.log("Auth Check:", authCheck);

// --------------------------------------------
// KEY TAKEAWAYS
// --------------------------------------------

console.log("\n=== Key Takeaways ===");
console.log("1. Pick<T, K> - SELECT specific properties (whitelist)");
console.log("2. Omit<T, K> - EXCLUDE specific properties (blacklist)");
console.log("3. Use Pick when you need FEW properties");
console.log("4. Use Omit when you need MOST properties");
console.log("5. Common in DTOs, forms, and API responses");
console.log("6. Combine with Partial for flexible updates");
