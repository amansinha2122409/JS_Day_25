//What are objects in javascript?
/* 
An object is a collection of key–value pairs, 
where keys are strings (or Symbols) and values can be anything 
(numbers, strings, functions, other objects, etc.).
*/ 
//What are function?
/*
A block of code to do some task
*/
//What is an event loop and call stack.
/*
A stack data structure where function calls are tracked.
Functions are pushed onto the stack 
when called and popped when they return a value.
*/
//What is the DOM?
/*
A tree-like representation of an HTML document.
JavaScript can access and modify this tree to change the webpage dynamically.
*/
//Difference between undefined vs not defined vs NaN
/*
undefined	
Variable is declared but not assigned a value	
let x; console.log(x);
undefined
not defined	Variable is never declared at all	
console.log(y); 
NaN	"Not-a-Number"
result of invalid math	
console.log("abc" / 2); // NaN
*/
//What are arrow functions?
/*
Shorter syntax for writing functions.
let add = (a, b) => a + b;
console.log(add(2, 3)); 
*/
//What is the for-in loop in JavaScript? Give its syntax
/*
Loops through enumerable properties (keys) of an object.
let car = { brand: "Tesla", model: "Model 3" };
for (let prop in car) {
  console.log(prop, car[prop]);
}
*/
//Explain Local Scope, Block Scope, Functional Scope and Scope Chain in javascript
/*
Local Scope: Variables declared inside a function are accessible only inside that function.
function test() {
  let x = 10; // local scope
}
Block Scope: Variables declared with let or const inside {} are accessible only within that block.
if (true) {
  let y = 20; // block scope
}

Functional Scope: Variables declared with var are scoped to the function, not the block.
if (true) {
  var z = 30; // function scope
}
Scope Chain: When a variable is not found in the current scope, 
JS looks upward through outer scopes until it finds it (or throws error).
*/
//What is difference between null and undefined and where to use what?
/*
null	
Intentional absence of value	
When you want to explicitly clear a variable’s value.

undefined	
Variable declared but value not set	
When something is missing or not yet assigned.
*/

//Write code to explain map and filter in arrays
var arr=[1, 2, 3, 4 , 5, 6]
console.log(arr.filter(a=>a<4)); //filters the array according to condn
console.log(arr.map(a=>a*2));   //applues a condn on all indeces of array

//Given an array of 0's and 1's find out number of 0's
var arr=[0,1,0,1,0,1,1,0,0]
var cnt=0
for(var i=0;i<arr.length;i++)
{
    if(arr[i]==0)
        cnt++
}
console.log(cnt);

//Given an array find out total no. of odd and even nos.
var arr=[1, 2, 3, 4 , 5, 6]
var cnt=0
console.log("Odd:");
for(var i=0;i<arr.length;i++)
{
    if(arr[i]%2!=0)
    {
        console.log(arr[i]);
    }
    else
    {
        console.log("Even:",arr[i]);
    }
}
console.log(cnt);

//Given a string find out number of vowels

let text = "JavaScript is Awesome!";
var cnt=0
let vowels = "aeiouAEIOU";
let count = 0;

for (let char of str) 
    {
    if (vowels.includes(char)) {
        count++;
    }
}

console.log("Number of vowels:", count);