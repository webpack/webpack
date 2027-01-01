"use strict";

// State that owned code keeps, and what of it plain code can have.

const { KINDS, kindOf, nameOfKind, read, reset } = require("./files/state");

exports.kinds = () => {
	reset(["b", "a"]);
	return [kindOf(0), kindOf(1), nameOfKind(1), read(), KINDS.letter];
};
exports.exported = () => Object.keys(require("./files/state")).sort();
exports.names = () => Object.keys(KINDS).map((name) => ({ name }));
