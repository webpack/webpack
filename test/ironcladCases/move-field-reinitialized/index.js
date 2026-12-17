"use strict";

// Assigning a moved path gives it a value again, as in Rust.
module.exports.run = () => {
	/** @type {Mutable<{ resolve: { alias: Record<string, string> } }>} */
	const options = { resolve: { alias: {} } };
	const resolve = options.resolve;
	void resolve.alias;
	options.resolve = { alias: {} };
	void options.resolve.alias;
	void { options };
};
