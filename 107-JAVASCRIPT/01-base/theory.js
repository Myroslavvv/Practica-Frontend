//======== Оператори
let a = 10;
let b = 5;
let c = 32;

c = c + a; // c+ = a
c = c - a; // c- = a
c = c * a; // c* = a
c = c / a; // c/ = a
c = 4 ** 2; //4 в квадраті=16
console.log(c);

//========== Data Types

const age = 30; //number
const name = "Myroslav"; //string
const Programmer = true; //boolean
let x; // undefined
//null
// console.log(typeof null)
console.log(1 / x); // NaN-not a number
console.log(typeof NaN); // Number

//=======priority
const fullAge = 30;
const birthYear = 1985;
const currentYear = 2025;
// > < ≥ ≤
const isFullAge = currentYear - birthYear >= fullAge;
console.log(isFullAge);

const num1 = 42;
const num2 = "42";
console.log(num1 === num2);
