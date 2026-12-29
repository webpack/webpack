"use strict";

// A strict file and a dynamic one that require each other.

const back = require("./files/back");

exports.plain = (value) => value + 1;
exports.around = () => back.down(5);
exports.whole = () => require("./files/whole")(20);
exports.renamed = () => [
	back.first(1),
	back.second(1),
	back.first === back.second
];

module.exports.late = () => back.late();
