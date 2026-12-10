//! Optional params ?
function genereateError(message?: string) {
  throw new Error(message);
}

genereateError();
genereateError("Error");

// Optional type
type User = {
  name: string;
  age: number;
  role?: "admin" | "guest";
};

//! nullish coalesting ??
// Sprawdza czy value is null lub undefined
let input = null;
const didProvideInput = input ?? false;
