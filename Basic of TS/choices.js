"use strict";
//! ENUM
var Role;
(function (Role) {
    Role[Role["Admin"] = 0] = "Admin";
    Role[Role["Editor"] = 1] = "Editor";
    Role[Role["Guest"] = 2] = "Guest";
})(Role || (Role = {}));
let user = Role.Guest;
// user = 3;
user = 0;
//! Union Types and Literals
let userRole = "admin";
let possibleReult;
// possibleReult = [-31, 0];
possibleReult = [-1, 444];
function access(role) { }
function access_user(user) {
    console.log(user.name);
}
const user1 = { name: "Jan", age: 2, role: "admin" };
access_user(user1);
