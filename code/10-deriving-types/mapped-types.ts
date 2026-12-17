type Operations = {
  readonly add: (a: number, b: number) => number;
  readonly subtract: (a: number, b: number) => number;
};

// ! Mapp types allow to mark soem properties as optional even when in the type or interface we are mapping from there ARE REQUIRED!!!
// So we can add ?
type Results<T> = {
  [Key in keyof T]?: number;
  //! [K in keyof T] will take all keys (property names) of the type so add or subtract for example
  // K or Key its just placehodler
  // later on it will assigne its value as number
  // the same is
  // type Result={
  //   add:number,
  //   subtract :number
  // }
  // But this time its more generic and eazy to use
};

let mathOperations: Operations = {
  add(a: number, b: number) {
    return a + b;
  },
  subtract(a: number, b: number) {
    return a - b;
  },
};

let mathResults: Results<Operations> = {
  add: mathOperations.add(5, 1),
  subtract: mathOperations.subtract(5, 2),
};

mathResults.add = 10;
