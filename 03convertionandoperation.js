let score = "33abc"

console.log(typeof score);
console.log(typeof(score));

let valueInNumber = Number(score)
console.log(typeof valueInNumber);
console.log(valueInNumber);


// "33" => 33
//"33acb" => NaA
//  true => 1
// false => 0

let isLoggedIn = 1

let booleanIsLoggenIn = Boolean(isLoggedIn)
console.log(booleanIsLoggenIn);

//"" => false
// "hitesh" => true

let someNumbers = 33
someNumbers = String(someNumbers)
console.log(someNumbers);
console.log(typeof someNumbers);