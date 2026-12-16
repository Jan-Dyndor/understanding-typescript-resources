export {};
type User = { name: string; age: number };

type UserKeys = keyof User; // its union type of all the keys of User like name or age
let validKey: UserKeys;
validKey = "age";
validKey = "name";

//! Its keyof is usefull for utilities fucntion that will get all keys for example and then it may extract some value based on the key
// extends object will make this immposbile to use this fucntion on string or numbers
function getProp<T extends object>(obj: T, key: keyof T) {
  const value = obj[key];
  if (value === undefined || value === null) {
    throw new Error("Accessing undefined or null value");
  }
  return value;
}

const user: User = { name: "Jan", age: 4 };

console.log(getProp(user, "age"));

// console.log(getProp<User>(user, "XXXXXX")); // ERROR
