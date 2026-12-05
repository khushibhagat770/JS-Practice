// 14th video ARRAYS
let heroes = ["batman","hulk","ironman","thor"];
// javascript ke array ko ham resize kr skte h
console.log(heroes[2]);
console.log(heroes[0]);
let num = [1,4,6,2,8,9];
// square braces nh bhi lagaye toh woh automatically add kr deta h 
num.push(10);// adds number at end
console.log(num);
num.pop();
console.log(num);
console.log(num.toString());
const k = num.slice(1,3);
console.log(k);
// slice use to take from index 1 till 3
const m = num.splice(1,3);
console.log(m);
console.log(num);
// the major difference between splice ans slice is that 
// slice doesn't chnage original array but splice changes original array 
heroes.push("bajrangbali")
console.log(heroes);
// 15th video ARRAYS
let main_hero = ["ram","shiva","ganesha"];
const allheroes = heroes.concat(main_hero);
console.log(allheroes);
// concat use to add multiple array in one array
const allnewhero = [...heroes, ...allheroes]
console.log(allnewhero);

let name = "khushi";
console.log(Array.isArray("khushi"));
console.log(Array.from("khushi"));
console.log(Array.from({name: "khushi"})) //intersting for interview
// identify nhi kr pa rha kiska array bnay either keys ka ya value ka so empty dega
let s1 = 300;
let s2 = 400;
let s3 = 600;
console.log(Array.of(s1,s2,s3));




// 29th video HIGH ORDER ARRAY LOOPS
const arr = [3,5,7,9];
for(const num of arr){
    console.log(num);
}
// without using while loop also we can print any array string using this for loop
const greet = "je vous aime";
for(const string of greet){
    console.log(string);
}

//MAPS
// map is an object that hold key and value pair
 const map = new Map()
map.set('state',"MP")
map.set('district',"balaghat")
map.set('country',"india")
console.log(map);
for(const key of map){
    console.log(key);
}
for(const [key,value] of map){
    console.log(key, ':' ,value);
}
const myObject = {
    game1 : 'NFS',
    game2 : 'spiderman'
}// objects are not iteratable by this for loop
// for(const [key,value] of myObject){
//     console.log(key, ':' ,value);
// }
//now we will iterate objects
for(const key in myObject){
    console.log(key);
}
for(const key in myObject){
    console.log(myObject[key]);
}
// this for in loop works for array too as u can see down
// not work with map because maps can't be iterative
let ak = ["ak","bhalu"];
for(const key in ak){
    console.log(ak[key]);
}

const code = ["cs","js","leetcode"];
code.forEach(function (val) {
    console.log(val)
} )

function printMe(item){
    console.log(item)
}
code.forEach(printMe)

console.log(Array.isArray(num));


//30th video FOREACH LOOP
const waterBody = ["river","pond","lake"];
const values = waterBody.forEach((item) =>{
    console.log(item);
    return item
})// jab maine return nhi likha tha tab bhi foreach loop kuch bhi return nhi kr rh tha , lekin after writing return manually also it's not returning anything that means foreach loop can't return
console.log(values);
// foreach values return nhi krta but filter krta h
const myNums = [1,2,3,4,5,6,7,8,9]
//filter operation
let newNums = myNums.filter((num)=> {
    return num>4
})
console.log(newNums);
// in filter call-back function rehta h ((num) => num>5),jisme values ko access kiya jayega aur condition deni hoti hai
// if u write scope means curly braces then u have to write return manually otherwise it will return empty array

const mynums = []
myNums.forEach((num)=>{
    if(num<4){
        mynums.push(num)
    }
})
console.log(mynums);
// for example books array bnaya h uske andr bhuut sare objects h different books ka genre name publish year and all through filter we can get particular genre and whatever we want

const xnum = [9,8,7,6,5];
const knum = xnum.map((n)=> n+10);//we can use map too in this case
console.log(knum);
const nnum = xnum.forEach((nk)=>{ 
    return nk+2;
})
console.log(nnum);

//CHAINING
const myNumbers = [1,2,3,4,5];
const chain = myNumbers
    .map((n1)=>n1*10)
    .map((n1)=>n1+1)
    .filter((n1)=> n1>=40)
console.log(chain);
//chaining me ham multiple times function lga skte h , jaise ki upar kiye h 
// upar pehle map me multiply hoga 10 se then jo new array bnega usme dusre map me 1 add hoga then filter me koi 40 se bda ya equal hua toh return ho jayega

//REDUCE METHOD
const number = [1,2,3];

const myTotal = number.reduce(function(acc,currVal){
    console.log(`acc: ${acc} and currVal: ${currVal}`);
    return acc + currVal
}, 0)// yha jo hamne 0 likha h woh ham accumulator ko initialize kr rhe h aur myTotal ke andr console wale me string interpolation `` use kr rhe aur ${ } iske through val access kr skte
console.log(myTotal);
// we can use this in shopping total like kitna money spend hua

const mytotal = number.reduce((ac,currval)=> ac+currval,0)
console.log(mytotal);
// above both works similar only above we have used function inside

const shoppingCart = [
    {item:"cosmetics",price:3000},
    {item:"clothes", price:6000},
        {item:"artstuff",price:890},
]
const priceToPay = shoppingCart.reduce((a,items)=> a+items.price, 0)
console.log(priceToPay);



//PROJECT WORK
//STUDENT GRADE 
const studentMarksheet = [
    {name :"akshat", mark : 100},
    {name : "khushi", mark : 99},
    {name : "prabhat", mark : 47},
    {name : "sneha", mark : 32},
    {name : "pulkit", mark : 70},
    {name : "ganesh",mark : 87},
    
]
const announce = studentMarksheet.filter((names)=> names.mark >50)
console.log(announce);