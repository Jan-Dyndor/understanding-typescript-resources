export {};
// class User {
//   name: string;
//   age: number;

//   constructor(n: string, a: number) {
//     this.name = n;
//     this.age = a;
//   }
// }

// ! In TS we have to have properites initialized, but we can make it shorter
// public twozy propertie za nas, behind the scenes A takze !!! przypisze wartosc do tej property ktora sie poda w
// konstruktorze dlatego nie potrzeba juz this
class User {
  constructor(
    public name: string,
    public age: number,
  ) {}
}

const user = new User("Max", 4);
// console.log(user);

//! Public vs Private in constructor

class User_ {
  public hobbbies: string[] = [];
  //! The main idea of public is how to access this property in the object.
  // Public allows dot notation and can be reasigend
  //! PRIVATE does not allow to access this value like assigning, printing all of that will not work
  // Tylko wewnatrz klasy moge ich uzywac
  constructor(
    private name: string,
    public age: number,
  ) {}

  greet() {
    console.log("Hello ", this.name);
  }
}

const user_ = new User_("Jan", 2);
console.log(user_);
user_.age = 90000;
console.log(user_);

console.log(user_.name);
