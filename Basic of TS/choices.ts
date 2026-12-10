//! ENUM
enum Role {
  Admin,
  Editor,
  Guest,
}

let user = Role.Guest;

// user = 3;
user = 0;

//! Union Types and Literals

let userRole: "admin" | "editor" | "guest" = "admin";

let possibleReult: [-1 | 1, number];
// possibleReult = [-31, 0];
possibleReult = [-1, 444];

// ! type aliases

type RoleType = "admin" | "editor" | "guest";

type User = {
  name: string;
  age: number;
  role: RoleType;
};

function access(role: RoleType) {}
function access_user(user: User) {
  console.log(user.name);
}

const user1: User = { name: "Jan", age: 2, role: "admin" };

access_user(user1);
