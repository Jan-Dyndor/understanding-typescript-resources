let hobbies = ["Sports", "Cooking"];

// hobbies.push(4);

//! Advance array types
let users: (string | number)[];
let users2: Array<string | number>;

users = [1.2, 4, "A", "B"];
users2 = [23, "B"];

// ! Tuple
let possibleResults: [number, number];
possibleResults = [1, -1];
// possibleResults = [-1, 3, 45];

//! Objects
let user: {
  name: string;
  age: number;
  hobbies: string[];
  role: {
    id: number;
  };
} = {
  name: "Max",
  age: 32,
  hobbies: ["Stort", "Cookig"],
  role: {
    id: 2,
  },
};

let val: {} = "some text"; //! Anny value of type other than NULL or UNDEFINED

// Flexible object types
let data: Record<string, number | string>;
data = { example_key: "example_value", example_key_2: 2 };
