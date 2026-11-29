# 💰 Assignment 14 — Personal Expense Tracker

**Personal Expense Tracker** is a beginner-friendly project created using **TypeScript**.

The purpose of this assignment is to understand TypeScript concepts through a practical expense tracking example.

---

## 📌 Project Information

| Detail | Description |
|---|---|
| Assignment | 14 |
| Project Name | Expense Tracker |
| Language | TypeScript |
| Compiler | TypeScript Compiler (tsc) |
| Runtime | Node.js |
| Editor | Visual Studio Code |

## 🛠️ 1. Project Setup

### Step 1: Create Project Folder

Create a folder at:

```text
E:\Projects\14asgmntsEtracker
```

### Step 2: Open VS Code

Open the project folder in Visual Studio Code.

Initially, create an `index.ts` file in the root directory.

### Step 3: Install TypeScript

Open the VS Code terminal and run:

```bash
npm install -g typescript
```

This command installs TypeScript globally.

### Step 4: Initialize TypeScript Configuration

Run:

```bash
tsc --init
```

This command creates the `tsconfig.json` configuration file.

### Step 5: Configure tsconfig.json

Uncomment and configure these properties:

```json
"rootDir": "./src",
"outDir": "./dist",
```

- **rootDir:** Specifies the source folder.
- **outDir:** Specifies where compiled JavaScript files will be generated.

### Step 6: Create Project Folders

Create two folders in the project root:

```text
Expense-Tracker/
│
├── src/
│   └── index.ts
│
├── dist/
│
├── tsconfig.json
└── README.md
```

Move `index.ts` into the `src` folder.

### Step 7: Compile TypeScript

Run this command from the project root:

```bash
tsc
```

The TypeScript compiler generates JavaScript output inside the `dist` folder.

Depending on your TypeScript configuration, you may also see declaration and source map files.

---

## 📚 2. Enum — Expense Categories

### What is an Enum?

**Enum** is a TypeScript feature that allows us to create a group of related named constant values.

We will use Enum to define expense categories.

### Enum Code

```typescript
enum Categories {
    Food,
    Transport,
    Bills,
    Entertainment
}
```

### Understanding Numeric Enum

By default, TypeScript assigns numeric values starting from `0`.

| Enum Member | Value |
|---|---:|
| Categories.Food | 0 |
| Categories.Transport | 1 |
| Categories.Bills | 2 |
| Categories.Entertainment | 3 |

**Important:** Enum values automatically increase by 1 unless manually specified.

---

## 📚 3. Type Alias — Expense

### What is a Type Alias?

In TypeScript, we use the `type` keyword to create our own custom data types.

It helps us define the structure of an object.

### Learning Point

> Learn how to create a custom type using the `type` keyword.

### Expense Structure

Our Expense Tracker requires five properties for every expense.

| Property | Data Type | Example |
|---|---|---|
| id | number | 1 |
| title | string | Biryani |
| amount | number | 850 |
| category | Categories | Food |
| notes | string | Dinner |

### Type Alias Code

```typescript
type Expense = {
    id: number;
    title: string;
    amount: number;
    category: Categories;
    notes: string;
};
```

**Understanding the code:**

- `type` — Creates a custom type.
- `Expense` — Name of our custom type.
- `{ }` — Defines the object structure.
- `id` — Expense ID.
- `title` — Expense name.
- `amount` — Expense amount.
- `category` — Expense category.
- `notes` — Additional information.

---

## 📚 4. Creating Expense Objects

Now we will create five different expense objects using our `Expense` type.

### Expense 1

```typescript
const expense1: Expense = {
    id: 1,
    title: "Biryani",
    amount: 850,
    category: Categories.Food,
    notes: "Dinner"
};
```

### Expense 2

```typescript
const expense2: Expense = {
    id: 2,
    title: "Bus Fare",
    amount: 100,
    category: Categories.Transport,
    notes: "Office Travel"
};
```

### Expense 3

```typescript
const expense3: Expense = {
    id: 3,
    title: "Electric Bill",
    amount: 2500,
    category: Categories.Bills,
    notes: "Monthly Electricity"
};
```

### Expense 4

```typescript
const expense4: Expense = {
    id: 4,
    title: "Movie Ticket",
    amount: 600,
    category: Categories.Entertainment,
    notes: "Weekend Movie"
};
```

### Expense 5

```typescript
const expense5: Expense = {
    id: 5,
    title: "Pizza",
    amount: 1200,
    category: Categories.Food,
    notes: "Dinner With Friends"
};
```

### Understanding the Object

| Code | Explanation |
|---|---|
| `const` | Declares a variable |
| `expense1` | Variable name |
| `: Expense` | Tells TypeScript which structure to follow |
| `{ }` | Object boundaries |
| `id` | Object property |
| `title` | Object property |
| `amount` | Object property |
| `category` | Object property |
| `notes` | Object property |

**Important:** Every object must follow the structure defined in the `Expense` type.

---

## 📚 5. Array of Objects — Expense[]

### What is an Array of Objects?

An array can store multiple values.

An array of objects stores multiple objects together in a single variable.

Example:

```typescript
[1, 2, 3, 4, 5];
```

### Creating an Expense Array

Now we will store all five expense objects inside one array.

```typescript
const expenses: Expense[] = [
    expense1,
    expense2,
    expense3,
    expense4,
    expense5
];
```

### Understanding the Code

| Code | Explanation |
|---|---|
| `const` | Declares a variable |
| `expenses` | Array name |
| `: Expense[]` | Array will contain Expense objects |
| `[` | Array starts |
| `expense1` | First object |
| `expense2` | Second object |
| `expense3` | Third object |
| `expense4` | Fourth object |
| `expense5` | Fifth object |
| `]` | Array ends |

### What Does Expense[] Mean?

`Expense[]` tells TypeScript:

> This array can contain multiple objects that follow the Expense structure.

### Display the Expense Array

```typescript
console.log(expenses);
```

This displays all five expenses in the console.

---

## ▶️ 6. Run the TypeScript Project

Open the terminal in the project root.

### Step 1: Compile TypeScript

```bash
tsc
```

### Step 2: Run JavaScript

```bash
node dist/index.js
```

**Expected Result:** You should see an array containing five expense objects in the terminal.

---

## 📚 7. Function — addExpense()

### What is a Function?

A function is a reusable block of code that performs a specific task.

In our Expense Tracker, we will create a function to add a new expense to an existing expense array.

### Our Function Needs Two Parameters

1. **prevExpenses:** The existing expenses array.
2. **newExpense:** The new expense object.

### Basic Function Structure

```typescript
function addExpense(
    prevExpenses,
    newExpense
) {

}
```

### Understanding the Function

| Code | Explanation |
|---|---|
| `function` | Keyword to create a function |
| `addExpense` | Function name |
| `()` | Parameters are written here |
| `{}` | Function body |

### Adding TypeScript Types

```typescript
function addExpense(
    prevExpenses: Expense[],
    newExpense: Expense
): Expense[] {

    return [...prevExpenses, newExpense];

}
```

### Understanding the Parameters

| Parameter | Data Type | Purpose |
|---|---|---|
| prevExpenses | Expense[] | Existing expense array |
| newExpense | Expense | One new expense object |
| return type | Expense[] | Returns a new expense array |

### Understanding the Spread Operator (...)

```typescript
return [...prevExpenses, newExpense];
```

Let's break it down:

- `...prevExpenses` — Copies all existing expenses into a new array.
- `newExpense` — Adds the new expense at the end.
- `return` — Sends the newly created array back.

**Important:** This approach does not modify the original array. It creates a new array.

---

## 📚 8. Creating Expense 6

Now let's create our sixth expense.

### New Expense Object

```typescript
const expense6: Expense = {
    id: 6,
    title: "Grocery",
    amount: 1500,
    category: Categories.Food,
    notes: "Monthly Shopping"
};
```

### Function Call

Now we will pass our existing array and the new expense object to the function.

```typescript
const updatedExpenses = addExpense(expenses, expense6);

console.log(updatedExpenses);
```

### Understanding the Function Call

| Code | Explanation |
|---|---|
| `addExpense()` | Calls the function |
| `expenses` | Existing array containing five expenses |
| `expense6` | New expense object |
| `updatedExpenses` | Stores the new array returned by the function |

---

## 📊 9. Understanding Two Different Arrays

After calling our function, we have two arrays.

### Original Array

```typescript
expenses
```

Contains **5 expenses**.

### Updated Array

```typescript
updatedExpenses
```

Contains **6 expenses**.

### Why Are There Two Arrays?

Because we used the Spread Operator:

```typescript
return [...prevExpenses, newExpense];
```

It creates a new array instead of modifying the original array.

### Expected Output

```text
Original: 5
Updated: 6
```

---

## ▶️ 10. Final Run Commands

Run these commands from the project root.

**First: Compile TypeScript**

```bash
tsc
```

**Second: Execute JavaScript**

```bash
node dist/index.js
```

---

## 🎯 11. Learning Progress

### Personal Expense Tracker — Assignment 14

- [x] Project Setup
- [x] TypeScript Installation
- [x] tsconfig.json Configuration
- [x] Enum — Categories
- [x] Type Alias — Expense
- [x] Creating Five Expense Objects
- [x] Array of Objects — Expense[]
- [x] Spread Operator — `...`
- [x] addExpense() Function
- [x] Adding Sixth Expense
- [x] Original vs Updated Array

---

## 🧠 12. What Did I Learn Today?

Through this assignment, I learned the following TypeScript concepts:

| No. | Concept | Purpose |
|---:|---|---|
| 1 | Enum | Group related constant values |
| 2 | Type Alias | Create custom data types |
| 3 | Objects | Store structured information |
| 4 | Array of Objects | Store multiple objects |
| 5 | Functions | Create reusable code |
| 6 | Parameters | Pass information to functions |
| 7 | Return | Return a result from a function |
| 8 | Spread Operator | Create a new array from existing values |
| 9 | Type Annotations | Define data types |
| 10 | TypeScript Compiler | Convert TypeScript into JavaScript |

---

**Assignment 14 — Personal Expense Tracker**

*Learning TypeScript step by step through practical coding.*

