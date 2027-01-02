"use strict";

// Strict code that changes the message of an error of dynamic code, which has it
// as its own.

const { named } = require("./files/renames");

const own = new TypeError("own");

exports.run = () => {
	own.message = "own";
	try {
		named(() => {
			throw own;
		});
	} catch (error) {
		return [error === own, error.message, own.message, error.name];
	}
};
