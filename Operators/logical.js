//Shows Value true or false boolean
// && = And = both condition has to be true for the output true
// || = OR only one condition is okay to be true 
// ! = Logical Not , Use exactly The opposite like when the condition is true it reproducr false and when the condition is false it reproduce true



let a = 4;
let b = 6;

let con_1 = a<b;
let con_2 = a === b;

console.log("a || b", !(con_1 || con_2) );