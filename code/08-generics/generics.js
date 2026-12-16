"use strict";
let names = ['Max', 'Anna'];
let store = {};
store.name = 'Max';
store.isInstructor = true;
let nameStore = {};
function merge(a, b) {
    return [a, b];
}
const ids = merge(1, 'Max');
function mergeObj(a, b) {
    return { ...a, ...b };
}
const merged = mergeObj({ userName: 'Max' }, { age: 35 });
console.log(merged);
class User {
    id;
    constructor(id) {
        this.id = id;
    }
}
const user = new User('i1');
user.id;
