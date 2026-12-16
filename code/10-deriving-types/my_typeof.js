"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const userName = "max";
//! JS typeof operator
console.log(typeof userName);
// It works that since userName is const and can not be assigned to any other vlaue than 'max' its type is max.
// But if thet variable would be let it could have different values it will be string
// Another example that we can use in fucntions foir example
const settings = {
    isTrue: false,
    difficulty: "medium",
    DB_Link: "URL...",
};
// But ths is code duplication adn we can use this
function some_function(s) { }
function some_fucntion_with_type(s) { }
// Above code will wrok the same
//! Different use case - the fucntion will call another function but need a fucntion type as parameter
function sum(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function performMathAction(cb) {
    // some code...
}
