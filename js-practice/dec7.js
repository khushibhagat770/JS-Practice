const name = "khushi";
const Count = 21;
console.log(name + Count + " value"); //concatinating
//string interpolation
console.log(`Hello my name is ${name} and my age is ${Count}`);

const nam = new String("khushi"); // another way to define string (type :'object') 
console.log(nam)

console.log(nam[0]);
console.log(nam.length);
console.log(nam.toUpperCase());
console.log(nam.charAt(4)); // using charAt we can check which char is at particular index
console.log(nam.indexOf('h')); // using indexOf we can check which index of particular character

const newString = nam.substring(0,4)// gives substring from 0 till 4
console.log(newString);

const anotherString = nam.slice(-2,6) // in slice -ve no. goes to end like -2 goes to 4th index
console.log(anotherString);
const n = "  huhh   ";
console.log(n.trim());// trim ne whitespace hta diya

const url = "https:-//khusi-%21.-com";
console.log(url.replace('%21','-'));// u can replace character 

console.log(url.includes('sun'));// u can check if character is there or not

console.log(url.split('-'));// particular character deke seprate kr skte 



//ARROW FUNCTION AND THIS 23rd video
const user = {
    username: "jaadu",
    price: 999,
     welcomeMessage: function(){
        console.log(`${this.username} , welcome to website`);
        console.log(this); //ye jo jo obj me h sbko dikhayega
//welcomeMessage is a method
     }
}
user.welcomeMessage()
user.username = "akshat"
console.log(user.username);
console.log(this); // node environment me h aur koi context nhi h isliye {} empty show krega
// lekin jab browser pe inspect krke console pe print kroge toh empty nhi balki window dikhayega
// INTERVIEWS me pucha jata h window kya h , window sbse jyada global object h

function chai(){
    let username = "kaapi"
    console.log(this);
}
// function ke andr print krte h toh bhuut sare cheeze aati h jo use kr skte
chai();

const uv = ()=>{ //arrow function
    let kname = "ganga"
    console.log(this);
}
uv()

const addTwo = (n1,n2) => { 
    return n1+n2;
}
console.log(addTwo(8,6));

const addtwo = (n1,n2) =>  (n1+n2); // agr ek hi line return krni toh aie bhi kr skte without return and curly braces

console.log(addtwo(9,8));

const add = (n1,n2) => ({username: "babli"}) // aur agr string return krna h toh curly braces use krna hi hoga
console.log(add());


