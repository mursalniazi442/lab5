// mathModule.js

import { toUpperCase } from "./stringModule.js";



export function add(a, b) {

  return Number(a) + Number(b);

}



export function subtract(a, b) {

  return Number(a) - Number(b);

}



// Default export

export default function multiply(a, b) {

  return Number(a) * Number(b);

}



// Combine functions across modules

export function addAndLogUpper(a, b) {

  const result = add(a, b);

  console.log(toUpperCase(result.toString()));

}


