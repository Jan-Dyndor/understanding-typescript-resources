"use strict";
const obj = {
    value: null,
};
console.log(obj?.value); // null
console.log(obj?.value ?? "No value"); // "No value"
