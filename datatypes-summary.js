//  Primitive 

//  7 types : String , Number, Boolearn, null(empty), undefined, Symbol,BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;
const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId)
//  last ma n aave aetle bigint bani jay
const bigNumber = 12345678n 


// Refernce (Non primitive)
// Array,objects, functions 

const heros = ["shaktiman" , "naagraj", "doga"]
let myObj ={
   name: "jay"
    
}

const myFunction=function(){
    console.log("Hello world");
}
console.log(typeof heros)
// 11.4.3 therory on ec39
// https://262.ecma-international.org/5.1/#sec-11.4.3
