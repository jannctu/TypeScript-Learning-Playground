# TypeScript Learning Playground

A hands-on repository for learning TypeScript from the ground up. This project contains daily exercises and examples to help you master TypeScript fundamentals and advanced concepts.

## Day 0: Setup Environment

Before you start learning TypeScript, you need to set up your development environment. Follow these steps:

### 1. Install NVM (Node Version Manager)

**macOS/Linux:**
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

After installation, restart your terminal or run:
```bash
source ~/.zshrc  # or ~/.bashrc depending on your shell
```

**Windows:**
Download and install [nvm-windows](https://github.com/coreybutler/nvm-windows/releases)

### 2. Install Node.js LTS 20

```bash
nvm install 20
nvm use 20
nvm alias default 20
```

Verify installation:
```bash
node --version  # Should show v20.x.x
```

### 3. Install pnpm

```bash
npm install -g pnpm
```

Verify installation:
```bash
pnpm --version
```

### 4. Install Visual Studio Code

Download and install VS Code from [https://code.visualstudio.com/](https://code.visualstudio.com/)

**Recommended VS Code Extensions:**
- TypeScript and JavaScript Language Features (built-in)
- ESLint
- Prettier - Code formatter
- Path Intellisense

### 5. Verify Your Setup

```bash
node --version
npm --version
pnpm --version
code --version
```

## Getting Started

Once your environment is set up, navigate to the daily exercise folders (day1, day2, etc.) and follow the README in each folder.

## Project Structure

```
ts-playground/
├── README.MD
├── day1/
│   ├── README.md
│   ├── day1.ts
│   └── day1.js
└── ... (more days to come)
```

## Learning Path

### Week 1: TypeScript for Frontend (Phase 1)

**Goal:** Read TypeScript types in frontend PRs without fear! 🎯

- **Day 0**: Environment Setup (you are here!)
- **Day 1**: TypeScript Basics - `type` vs `interface`, Optional fields `?`, Union types, `null | undefined`
- **Day 2**: Literal Union Types - Status types (`"idle" | "loading" | ...`), Type Guards
- **Day 3**: Utility Types Part 1 - `Partial<T>`, `Pick<T, K>`, `Omit<T, K>`
- **Day 4**: Utility Types Part 2 - `Record<K, V>`, Function Types
- **Day 5**: Generics & Real-World Practice - Reading generics, DTO types for API responses, Helper functions

### Week 1 Deliverables
By the end of Week 1, you will:
- ✅ Define DTO types for API responses
- ✅ Write helper functions with proper TypeScript types
- ✅ Read and understand TypeScript code in frontend projects

Happy Learning! 🚀
