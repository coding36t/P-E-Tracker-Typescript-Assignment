enum Categories {
    Food,
    Transport,
    Bills,
    Entertainment
}

type Expense = {
    id: number,
    title: string,
    amount: number,
    category: Categories,
    notes: string
}

const expense1: Expense = {
    id: 1,
    title: "Briyani",
    amount: 850,
    category: Categories.Food,
    notes: "Dinner"
}

const expense2: Expense = {
    id: 2,
    title: "Bus Fare",
    amount: 100,
    category: Categories.Transport,
    notes: "Office Travel"
}

const expense3: Expense = {
    id: 3,
    title: "Electric Bill",
    amount: 2500,
    category: Categories.Bills,
    notes: "Monthly Electricity"
}

const expense4: Expense = {
    id: 4,
    title: "Movie Ticket",
    amount: 600,
    category: Categories.Entertainment,
    notes: "Weekend Movie"
}

const expense5: Expense = {
    id: 5,
    title: "Pizza",
    amount: 1200,
    category: Categories.Food,
    notes: "Dinner With Friends"
}

/* Array of Objects. */

const expenses: Expense[] = [
    expense1,
    expense2,
    expense3,
    expense4,
    expense5
];

function addExpense (
    prevExpenses: Expense[],
    newExpense: Expense
): Expense[] {
    return [...prevExpenses, newExpense];
}



const expense6: Expense = {
    id: 6,
    title: "Grocery",
    amount: 1500,
    category: Categories.Food,
    notes: "Monthly shopping"
};


const updatedExpenses = addExpense(expenses, expense6);

console.log(updatedExpenses);

console.log("Original:", expenses.length);
console.log("Updated:", updatedExpenses.length);