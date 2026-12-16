"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let validKey;
validKey = "age";
validKey = "name";
//! Its keyof is usefull for utilities fucntion that will get all keys for example and then it may extract some value based on the key
function getProp(obj, key) {
    const value = obj[key];
    if (value === undefined || value === null) {
        throw new Error("Accessing undefined or null value");
    }
    return value;
}
const user = { name: "Jan", age: 4 };
console.log(getProp(user, "name"));
console.log(getProp(user, "XXXXXX"));
