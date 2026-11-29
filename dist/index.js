"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Categories;
(function (Categories) {
    Categories[Categories["Food"] = 0] = "Food";
    Categories[Categories["Transport"] = 1] = "Transport";
    Categories[Categories["Bills"] = 2] = "Bills";
    Categories[Categories["Entertainment"] = 3] = "Entertainment";
})(Categories || (Categories = {}));
const expense1 = {
    id: 1,
    title: "Briyani",
    amount: 850,
    category: Categories.Food,
    notes: "Dinner"
};
const expense2 = {
    id: 2,
    title: "Bus Fare",
    amount: 100,
    category: Categories.Transport,
    notes: "Office Travel"
};
const expense3 = {
    id: 3,
    title: "Electric Bill",
    amount: 2500,
    category: Categories.Bills,
    notes: "Monthly Electricity"
};
const expense4 = {
    id: 4,
    title: "Movie Ticket",
    amount: 600,
    category: Categories.Entertainment,
    notes: "Weekend Movie"
};
const expense5 = {
    id: 5,
    title: "Pizza",
    amount: 1200,
    category: Categories.Food,
    notes: "Dinner With Friends"
};
/* Array of Objects. */
const expenses = [
    expense1,
    expense2,
    expense3,
    expense4,
    expense5
];
function addExpense(prevExpenses, newExpense) {
    return [...prevExpenses, newExpense];
}
const expense6 = {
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
//# sourceMappingURL=index.js.map