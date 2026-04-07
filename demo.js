console.log(453)
//1.var--> it is a functional scope
var a=10;//declare
console.log(a);
var a=20;//redclare
console.log(a)
//re assign
var x;
x=30;//re assign
console.log(x);


//2.let---> block scope
let a=20;//declare
console.log(a);

//let a=30;//cant redeclare
//console.log(a);

let c;//re assign
c=30;
console.log(c);


//3.const
const country="india"//declare
console.log(country);

// const country="usa";//cant be redeclare
// console.log(country)