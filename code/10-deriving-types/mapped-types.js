"use strict";
let mathOperations = {
    add(a, b) {
        return a + b;
    },
    subtract(a, b) {
        return a - b;
    },
};
let mathResults = {
    add: mathOperations.add(5, 1),
    subtract: mathOperations.subtract(5, 2),
};
mathResults.add = 10;
