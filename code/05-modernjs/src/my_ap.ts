//! LET and CONST
const user_name = "Max";
let user_age = 30;

user_age = 33333;
// name = "CAN NOT CHAGE THIS";

// SCOPE - let and cosnt are blocked scope
function add(a: number, b: number = 4) {
  var result = a + b;
  return result;
}

//! ARROW fucntions
const addArrow = (a: number, b: number) => {
  return a + b;
};

const printOutput = (output: string | number) => {
  console.log(output);
};

//! ARRAYS
const hobbies: string[] = ["Sports", "Cooking"];

// Rozpakowanie obiektu
const activeHobbies = ["Hiking", ...hobbies];
// Rozpoakowanie obiektu inaczej
activeHobbies.push(...hobbies);

// To dziala tez na obiekatach
const person = { name: "Max", age: 5 };

const copiedPerson = { ...person }; // ! Create new object
// const copiedPerson = person; To nie dziala! Kopjuje tylko miejsce w pamieci a nei obiekt

//! REST parameters
// Adding multiple values like 4 params or 30
// ...numbers to zmeinei 1,2,3,4 w liste parametrow w [1,2,3,4]
const add_rest = (...numbers: number[]) => {
  let resutlt = 0;
  for (const number of numbers) {
    resutlt += number;
  }
  // OR
  numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
  }, 0);
};

// Now we can use, no matter how many params
add_rest(1, 2, 3);
add_rest(1, 2, 3, 4, 5, 6, 7, 8);

//! Array and Object destructuring
const [hobby1, hobby2, ...remainingHobbies] = hobbies;

const { name, age, ...theRestOfObject } = person;
