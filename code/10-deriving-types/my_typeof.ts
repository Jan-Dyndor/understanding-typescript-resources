export {};
const userName = "max";
//! JS typeof operator
console.log(typeof userName);
//! TS operator
type UserName = typeof userName; // type is max, so it take
// It works that since userName is const and can not be assigned to any other vlaue than 'max' its type is max.
// But if thet variable would be let it could have different values it will be string

// Another example that we can use in fucntions foir example

const settings = {
  isTrue: false,
  difficulty: "medium",
  DB_Link: "URL...",
};

// we can create another type of this to make sure we have all the keys inside the opject that we need to pass to fucntion
type Settings = { isTrue: boolean; difficulty: string; DB_Link: string };

// But ths is code duplication adn we can use this

function some_function(s: typeof settings) {}
function some_fucntion_with_type(s: Settings) {}
// Above code will wrok the same

//! Different use case - the fucntion will call another function but need a fucntion type as parameter
function sum(a: number, b: number) {
  return a + b;
}
function subtract(a: number, b: number) {
  return a - b;
}

type SumFn = typeof sum;
type SubtractFn = typeof subtract;

function performMathAction(cb: SumFn | SubtractFn) {
  // some code...
}
