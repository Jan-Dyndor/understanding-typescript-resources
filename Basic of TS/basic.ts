console.log("hi");

//! TYPES 
let userName:string =""; 
userName="Ada"
console.log(userName);

let age = 23
// age = "A"
console.log(age)

export { };

// ! Setting types in functions 
function add(a:number, b = 5){
    return a + b;
} ;

console.log(add(1))
console.log(add(1,2))
// console.log(add(1,"3"))

// ! ANY type 
