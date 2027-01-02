"use strict";

// A closure of strict code given twice is one function, and another each time
// it is made.

const { both, deep, keep, rounds, twiceTold } = require("./files/same");
const { functions, lines } = require("./files/told");

module.exports.calls = [both(1), both(2)];
rounds(3);
deep(3);
keep();
const own = (value) => value * 2;
twiceTold(own, "own");
module.exports.own = functions.includes(own);
for (let i = 0; i < 40; i++) both(i);
module.exports.count = functions.length;
module.exports.lines = lines;

// Kept by a field, it is called for good; lent for a call, it is not.
module.exports.kept = functions[
	Number(lines.find((line) => line.startsWith("kept")).split(" ")[1])
](1);
