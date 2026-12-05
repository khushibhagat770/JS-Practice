let accoutNo = 1234;
var email = khu09;
console.table(accountNo,email);
"use strict"; // treat all JS code as newer version
// alert(3+3) // we are using node.js , not browser
let name = "khushi"
let age = 18
let isloggedIn = false;
console.table(name,age);
console.log(typeof null);




// Functions date-1Dec 19th and 20th no. video
// functions means whatever code u have written usko package me bnd krna
function say(){ 
console.log("H");
console.log("I");
}

say()
// in JS we don't need to type the datatype for rx: n1 and n2 are int but it's unnessary to define datatype

function addNo(n1,  n2){ // n1 and n2 are parameter
    console.log(n1+n2);
}

addNo(3,4) // prints 7 // 3,4 are argument
addNo(3,"4") // here 3 is int but 4 is string so in JS it will convert 3 to string only 
// prints 34

const result = addNo(3,5) // storing 8 in result variable
console.log("Result: ",result);// says undefined

function loginUserMessage(username){
    return `${username} just logged in`
}
console.log(loginUserMessage("khushi")) // prints khushi just logged in
console.log(loginUserMessage())// prints undefined just logged in

function calculateCartPrice(...num1){ // ... is rest operator will learn in detail later
    return num1
}// rest operator means jitne bhi item h usko ek sath krke de do
console.log(calculateCartPrice(200,78,65)) // prints [200,78,65]

const user = { // object is created as user
    username : "khushi",
    price : 9011
}
function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is $(anyobject.price)`);
}// prints Username is khushi and price is 9011
handleObject({
    username: "sam",
    price:999
})
const myNewArray = [200,78,65,60]
function returnSecondValue(getArray){
    return getArray[2] 
}
console.log(returnSecondValue(myNewArray)); // prints 65








// FIND MAXIMUM OF THE ARRAY
const array = [7,6,4,2,1]
const max=Math.max(...arr);
console.log(max); //6