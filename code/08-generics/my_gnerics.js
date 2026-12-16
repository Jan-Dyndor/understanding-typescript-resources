"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let names = ["a", "b"];
let names_gen = ["a"];
//! we can create multiple objects with different data types
let store = {};
store.name = "Jan";
store.isTrue = true;
let nameStore = {};
nameStore.name = "Jan";
//! Generic function - a and b will be generic but not ANY not to turn off the type annotations
function merge(a, b) {
    return [a, b];
}
merge(1, 2);
merge("s", "d");
//! This deos not work
// merge(1,"3")
// but this does
function merge_TU(a, b) {
    return [a, b];
}
merge_TU(1, "4");
merge_TU(1, 2);
//! What ikf we want to build a fucniton to merge object but NOT some other types
// ! We need constrains for types
// extends tells TS that actuial types we will use MUST extend with the secodn type
function mergeObj(a, b) {
    return { ...a, ...b }; // For examplle we can not do this with numbers like ...1  does not make sense
}
// const mergeObj_1 = mergeObj(1,2); This will not work since number is not an object
const mergeObj_2 = mergeObj({ name: "Jane", age: 23 }, { role: "Admin", occupation: "Fullstack" });
console.log(mergeObj_2);
