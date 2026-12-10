//! NULL
let a: null;
a = null;
// a = "Hi";

//! Undefined
let b: undefined;
// b = null;

// zalozenie ze mam HTML element
const inputElement = document.getElementById("Some-ID");
// top mopze byc null jak nie nie ma takeigo elemetu

// if (!inputElement){
//     throw new Error("Null input element");
// }

// Ten kod powduje ze TS nie narzeka iz inputElement jest null ale wciaz jego wartosc .value mzoe byc null

// Ale to jest dlugi kod i lekko przeszkadza wiec mozna zastoswac ?
//!
console.log(inputElement?.value);

// ? To jest jak by inline check czy dany obiekt to null. Pojdziemy dalej tlyko jak to sie okaze NIE null
// ! ? operator pozwala nie pisac if statemnt za kazdyum razem ale nei mamy tez fallback jak sie okaze ze to jet null jednak to mamy run time error i zwraca UNDEFINED!!!

//
//
//! W tym przypadku value dalej daje blad
// Dzieje sie tak dalego ze TS nie wie czy HTMLelement zebarny po ID ma takie property jak 'value'. Inpout to ma ale HTML paragraf juz nie a TS nie wei co beirzemy. Rozwiazaniem jest:
//! Type Casting
// Gdzie wyraznie przkazujemy czym jest ten element i jaki ma typ
//! Ale tutaj tez zapewniam TS ze ta wartosc nigdy nie bedzie NULL! TS jak by wierzy mi ze WIEM ze ten element istnieje
//! A ten element moze  nie istniec , lub moze ktos go usunie z HTML kiedys weic dodaje sie | null
// Ale TS teraz przynajmniej wie ze robie to na input element i on na pewno ma wartosc .value
const inputElementCast = document.getElementById(
  "some_id",
) as HTMLInputElement | null;
console.log(inputElementCast?.value);

// Ale jak chce zrobic bezpieczny callabck to robi tak
const inputElementCastSafe = document.getElementById(
  "some_id",
) as HTMLInputElement | null;

console.log(
  inputElementCastSafe?.value ??
    "NO value at given element. It Retrunred underfined",
);
// 1. Operator ?. sprawdza obiekt
// inputElementCastSafe?.value
// - Jeżeli obiekt jest null lub undefined → zwraca undefined.
// - Jeżeli obiekt istnieje → odczytuje jego właściwość value, niezależnie od jej zawartości.
// 2. Operator ?? sprawdza wynik odczytu
// inputElementCastSafe?.value ?? "No value"

// Jeżeli odczytana właściwość value jest null lub undefined, zostanie wykorzystany fallback "No value".
