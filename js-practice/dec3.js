//OBJECTS //16th video
// singleton : objects jisse ham constructor ke through bnate h usko singleton kehte h
const mySym = Symbol("key1") // Symbol liya h 
//object literals
const jsUser = {
    name: "khushi",
    "full-name": "jaadu",
    [mySym]:"mykey1", // symbol ko object ke andr dalna h, it's the format
    age:21,
    location: "Jaipur",
    email: "khushibhagt.com"
} // one way to create obj
console.log(jsUser.email) // normal way to access object values
console.log(jsUser["email"]) // other way to access object values
//console.log(jsUser.full-name) //full-name of quotation ke andr rkhna se . ke through access nhi kr 
//skte but works with square
console.log(jsUser["full-name"])
console.log(jsUser[mySym]) //only through square braces we can print 

jsUser.email = "khushibhagat.com"// overwrite kr diya email ko
//Object.freeze(jsUser) // agr aab changes nhi chahte then freeze kr diya obj ko
console.log(jsUser); // by printing tumhe  Symbol(key1): 'mykey1' , aise print hoga 
// for mySym , interviewer can ask to create symbol and insert in object then print

jsUser.greeting = function(){
    console.log(`Hello JS user,$(this.name)`);//we will use string interpolation(``) using ${this.name} we will access val of name inside obj
}
//console.log(jsUser.greeting); // says undefined
console.log(jsUser.greeting());


// 18th video
const course = {
    coursename : "JS",
    fees : "999",
    coursementor:"hitesh"
}
const{coursename:cname} = course//{coursename:cname} through this u are giving new name to coursename
console.log(cname);
// upar const{coursename:cname} = course iske through directly console me cname ya agr naya naam nhi diya h toh coursename dal denge wrna course.coursename dalna hota console me

// {
//     "name" : "jaadu",
//     "price" : "09"
// }
// yeh upar curly braces me JSON likha hua h ,further study krenge isse bhi







//PROJECT WORK :- TASK AND UPDATE TASK

const task = [
    {id:1, work: "4 leetcode"},
    {id:2 , work: "Development"},
    {id:3, work: "Project implement"},
    {id:4 , work: "academic work"},
]
console.log(task);
const change = task[3].work = "Reasearch for intern";
console.log(task);
