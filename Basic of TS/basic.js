console.log("hi");
//! TYPES 
let userName = "";
userName = "Ada";
console.log(userName);
let age = 23;
// age = "A"
console.log(age);
// ! Setting types in functions 
function add(a, b = 5) {
    return a + b;
}
;
console.log(add(1));
console.log(add(1, 2));
export {};
