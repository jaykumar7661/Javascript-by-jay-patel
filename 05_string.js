const name = "jay"
const repoCount = 6
// this syntex is old 
// console.log(name +  repoCount + "value")

// this is new genration string syntex is called string interperson
// console.log(`Hello my name is ${name} and my repocount is ${repoCount}` );

const gameName = new String('jaypatel')

console.log(gameName [0]);
console. log (gameName.__proto__);

console.log(gameName.length)
console.log(gameName.toUpperCase())
console.log(gameName.charAt(5))
console.log(gameName.indexOf('p'))

const newString = gameName.substring(0,4)
console.log(newString)

const anotherString = gameName.slice(-7,4)
console.log(anotherString)

// for input form
const newStringOne = "  jay  "
console.log(newStringOne)
console.log(newStringOne.trim())
// koi pan vastu ne replace karva !
const url = "https://jay.com/jay%20patel"
console.log(url.replace('%20','-'))

console.log(url.includes('bahubali'))

console.log(gameName.split('-'))