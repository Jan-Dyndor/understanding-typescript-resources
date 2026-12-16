export {};
let names: string[] = ["a", "b"];
let names_gen: Array<string> = ["a"];
//! Generic type
type DataStore<T> = {
  [key: string]: T;
};
//! we can create multiple objects with different data types
let store: DataStore<string | boolean> = {};
store.name = "Jan";
store.isTrue = true;

let nameStore: DataStore<string> = {};
nameStore.name = "Jan";

//! Generic function - a and b will be generic but not ANY not to turn off the type annotations
function merge<T>(a: T, b: T) {
  return [a, b];
}
merge<number>(1, 2);
merge<string>("s", "d");
//! This deos not work
// merge(1,"3")
// but this does

function merge_TU<T, U>(a: T, b: U) {
  return [a, b];
}
merge_TU(1, "4");
merge_TU(1, 2);

//! What ikf we want to build a fucniton to merge object but NOT some other types
// ! We need constrains for types
// extends tells TS that actuial types we will use MUST extend with the secodn type
function mergeObj<T extends object, U extends object>(a: T, b: U) {
  return { ...a, ...b }; // For examplle we can not do this with numbers like ...1  does not make sense
}
//? const mergeObj_1 = mergeObj(1,2); This will not work since number is not an object

const mergeObj_2 = mergeObj(
  { name: "Jane", age: 23 },
  { role: "Admin", occupation: "Fullstack" },
);
console.log(mergeObj_2);

// ! generic Class
class User<T> {
  constructor(public id: T) {}
}

const user1 = new User(1);
const user2 = new User("aaaa");

//! Generic Interface
interface UserInt<T> {
  id: T;
}
const userInterface: UserInt<number> = { id: 2 };
const userInter2: UserInt<string> = { id: "ELLLLOO" };
