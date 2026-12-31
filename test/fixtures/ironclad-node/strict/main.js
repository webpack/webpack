"use strict";

/* eslint-disable no-console */

// Dynamic code beside strict code, each with a table of its functions.
const { counted, linked } = require("./closures");

const doubled = [1, 2, 3].map((n) => counted(n) * 2);
console.log(doubled.join(), linked(4));
