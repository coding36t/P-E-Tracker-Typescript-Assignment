14 Assignment Expance tracker is expance tracker project which is created using typescript

creat a folder E:\Projects\14asgmntsEtracker
then open vs code and created index.ts on root
now i have reame.txt
and index.ts in the project also i have run in terminal
npm install -g typescript
and then i run command 
tsc --init 
file created tsconfig.json
then i uncoments

"rootDir": "./src",
    "outDir": "./dist",

in tsconfig.json file.
and create  folder src on root and move index.ts file in src folder
and 2nd folder dist and run command in terminal
tsc                         <!--  Tsc alaways run on Root -->
now i ahave 
index.d.ts
index.d.ts.map
index.js
index.js.map 
in dist folder

and 
index.ts

in src folder

tsconfig.json 
and readme.md
on root

(enum TypeScript ka ek feature hai jis se hum related constant values ka ek group bana sakte hain.

Enum member	Value
TypeScript by default numeric enum ki values 0 se start karta hai.  
Categories.Food	            0
Categories.Transport	    1
Categories.Bills	        2
Categories.Entertainment	3)   <!--  /*kuch error vs code restart per jatey hain*/ -->

now my enum have this code only in index.ts
enum Categories {
    Foods,
    Transport,
    Bills,
    Entertainment
}


Type Alias (type Expense) structure Define karne k liye 
<!-- Learning Points: TypeScript mein apna custom type kaise banate hain.
     type keyword se hum apna custom data type bana sakte hain. -->

1. id >>>>>>(ki value)>>>>> number      
2. title >>>(ki value)>>>>> String      
3. amount>>>(ki value)>>>>> number     
4. category>(ki value)>>>>> categories 
5. Notes>>>>(ki value)>>>>> String      

Example: Hamare Expense Tracker mein har expense ka ek fixed 
structure hoga.

Property	                Data Type               	Example
id	                        number	                       1
title	                    string	                    Biryani
amount	                    number	                      850
category	                Categories	                 Food
notes                   	string	                    Dinner

now i made expense1, expense2, expense3, expense4, expense5,  Object in typescript.

like:
<!-- const expense1: Expense = {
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
 -->

const — variable banata hai.
expense1 — variable ka naam hai.
: Expense — TypeScript ko batata hai ke object ka structure Expense type jaisa hona chahiye.
{ } — object ki boundaries hain.
id, title, amount, category, notes — object ki properties hain.




TypeScript ka ek important concept : Array                of Objects.
                                        /* [1,2,3,4,5]; */  
<!-- const expenses: Expense[] = [
    expense1,
    expense2,
    expense3,
    expense4,
    expense5
]; -->

Code's              Detail
const	            Variable declare karna
expenses	        Array ka naam
: Expense[]	        Is array mein Expense type ke objects honge
[	                Array start
expense1	        Pehla object
expense2	        Doosra object
expense3	        Teesra object
expense4	        Chautha object
expense5	        Paanchwa object
]	                Array end

Expense[]           ka matlab

TypeScript ko batana ke is array mein Expense type ke objects hi honge.

console.log(expenses); <!-- Likh kar Array ko console mein check karein -->

Ab run karein
terminal mein project root pe:
tsc

then:
node dist/index.js

Aapko console mein 5 expenses ka array nazar aayega.


Function Of addExpense

Hamare assignment mein function ko do cheezen chahiye:

1. prevExpenses — pehle se mojood expenses ki array. <!-- Previous Expenses -->
2. newExpense —   naya expense object.                 <!-- New Expense --> 
Like:
    function addExpense(prevExpenses, newExpense) {

}

<!-- 
function                function banane ka keyword.

addExpense              function ka naam.

()                      function ke parameters likhne ki jagah.

{}                      function ka body, jahan kaam hoga. -->

CODE:
function addExpense (
    prevExpenses: Expense[],
    newExpenses: Expense
){

}

<!-- Hamare function mein 2 parameters hain:
1. prevExpenses — purani expenses array.
2. newExpense — naya expense object.

prevExpenses: Expense[]  // Multiple expenses (Array)
newExpense: Expense      // Sirf ek expense (Object) -->

<!-- function ke { } ke andar ki line: -->
return [...prevExpenses, newExpense];

<!-- Is line ko samjhein
- ...prevExpenses — purane tamam expenses naye array mein copy honge.
- newExpense — naya expense akhir mein add hoga.
- return — function naya array wapas dega. -->

<!-- Complete CODE:  -->
const expense6: Expense = {
    id: 6,
    title: "Grocery",
    amount: 1500,
    category: Categories.Food,
    notes: "Monthly shopping"
};


<!-- New Expense -->
const expense6: Expense = {
    id: 6,
    title: "Grocery",
    amount: 1500,
    category: Categories.Food,
    notes: "Monthly shopping"
};


<!-- 
Function call -->
const updatedExpenses = addExpense(expenses, expense6);

console.log(updatedExpenses);

Breakdown CODE:
addExpense()            function call ho raha hai.
expenses                purani 5 expenses ki array.
expense6                naya expense object.
updatedExpenses         function se milne wali nayi array.

Finaly run 
tsc                      <!-- for index.ts -->
node dist/index.js       <!--  dist mein jo index.js hai us kay liye -->

<!-- Yahan do arrays hain:

- expenses                  original array, jisme 5 expenses hain.
- updatedExpenses           new array, jisme 6 expenses hain.

Kyun? Kyun ke humne spread operator use kiya: -->

return [...prevExpenses, newExpense];

<!-- Ye original array ko modify nahi karta. Ye ek naya array banata hai. -->



Learning Point
Aaj aapne kya seekha?
Personal Expense Tracker — Progress

                                        Enum Categories
                                        Completed

                Type Alias Expense
                Completed

                                                        5 Expense Objects
                                                        Completed

        Expense Array Expense[]
        Completed

                                    Spread Operator ...
                                    Completed

                                                            addExpense() Function
                                                            Completed
