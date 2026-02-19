// app.js

import multiply, { add, subtract, addAndLogUpper } from "./mathModule.js";

import { toUpperCase, toLowerCase } from "./stringModule.js";

import { findMax, reverseArray } from "./arrayModule.js";



// Part 4: Using modules

console.log("Add:", add(5, 3));

console.log("Subtract:", subtract(10, 4));

console.log("Uppercase:", toUpperCase("hello"));

console.log("Lowercase:", toLowerCase("HELLO"));



// Part 5: Default export (multiply)

console.log("Multiply:", multiply(4, 5));



// Part 6: Array module

console.log("Max:", findMax([1, 2, 3, 4, 5]));

console.log("Reversed:", reverseArray([1, 2, 3]));



// Part 7: Combine across modules (logs uppercase result)

addAndLogUpper(10, 20);



// Part 8: Final challenge

// Find max -> multiply by value -> convert result to uppercase

const numbers = [3, 9, 2, 15, 7];

const maxNum = findMax(numbers);

const multiplied = multiply(maxNum, 2);

const finalText = toUpperCase(multiplied.toString());



console.log("Final Challenge:", finalText);