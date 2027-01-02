"use strict";

// What strict code passes its closures to: which were there before, by number.

const functions = [];
const lines = [];

const told = (run, name) => {
	let at = functions.indexOf(run);
	if (at === -1) at = functions.push(run) - 1;
	lines.push(`${name}: ${at} ${run(10)}`);
};

module.exports = { functions, lines, told };
