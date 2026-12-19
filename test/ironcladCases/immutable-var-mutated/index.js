"use strict";

// `var` is a binding like any other: immutable unless it is typed `Mutable<T>`.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		var settings = { level: "info" };
		settings.level = "debug";
		/** @type {Mutable<string[]>} */
		var buffer = [];
		buffer.push(settings.level);
	}
};
