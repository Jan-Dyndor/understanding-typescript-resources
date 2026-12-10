// ! Return type
function add(a: number, b: number): number {
  return a + b;
}

//! VOID return type
function log(mess: string) {
  console.log(mess);
}

//! NEVER
function logAndThrow(errorMessage: string): never {
  // This function will never be finished beaceuse it throw an error and if that error is never catch adn it will never have any value
  console.log(errorMessage);
  throw new Error(errorMessage);
}

//! Function as type
function performJob(func: Function) {
  //...
  func();
}
// We can do this like that or be more specific
// to create some arrow fucntion what will it take as params and what will it return
// (parameters of fucntion we want to get ) => what does this function returns
function performJob2(func: (message: string) => void) {
  //...
  func("param");
}

performJob2(log); // >> Tu przakzuej funckje log do funckji i ptoem daje jej paramter jakis
// Tu przekazuje referencje do funckjie log i dalej w kodzie robie
// func = log
// func(param)

// performJob2(log("Hi"));
// To nie dziala bo NAJPIERW wowoluje funkjcie log(hi) i przakzuje do funkjci undefined bo ona nic nie zwrca

//! Funckja ktora przyjmuje inan funckje ALE z danym message
function performJob3(func: (mess: string) => void, message: string) {
  //...
  func(message);
}

// Tu przakujze funkcje i jej paramtery jak wygaldaja a nastepnie paramater do wyswietlenia
performJob3(log, "Hi from param");
