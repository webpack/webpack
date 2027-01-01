"use strict";

// Functions strict code keeps past the call it is given them in.

const { Listener, hold } = require("./files/stored");

exports.held = () => {
	let by = 2;
	hold((value) => value * by);
	by = 3;
	return hold((value) => value - by);
};
exports.instances = () => {
	const seen = [];
	const listener = new Listener((value) => seen.push(value));
	return [listener.tell(5), listener.tell(6), seen];
};
