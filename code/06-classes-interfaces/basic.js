"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// class User {
//   name: string;
//   age: number;
//   constructor(n: string, a: number) {
//     this.name = n;
//     this.age = a;
//   }
// }
// ! In TS we have to have properites initialized, but we can make it shorter
// public twozy propertie za nas, behind the scenes A takze !!! przypisze wartosc do tej property ktora sie poda w
// konstruktorze dlatego nie potrzeba juz this
class User {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
const user = new User("Max", 4);
// console.log(user);
//! Public vs Private in constructor
class User_ {
    name;
    age;
    hobbbies = [];
    //! The main idea of public is how to access this property in the object.
    // Public allows dot notation and can be reasigend
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
const user_ = new User_("Jan", 2);
console.log(user_);
user_.age = 90000;
console.log(user_);
