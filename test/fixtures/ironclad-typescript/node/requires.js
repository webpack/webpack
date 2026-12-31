"use strict";

const { greet, Person } = require("./files/names.ts");
const values = require("./values.ts");

module.exports = {
	greets: () => greet(new Person("Bob", 5)),
	reads: () => [Object.keys(values), values.area(2, 3)]
};
