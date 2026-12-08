
//! ANY type - accepts any type of value, turns off TS type checking 
let age :any= 3 ; 

age = "55";
age = [];
age = {};
age = true; 

//! Union types 
let age2 : string | number = 3;

age2 = "44"
// age2 = false;
