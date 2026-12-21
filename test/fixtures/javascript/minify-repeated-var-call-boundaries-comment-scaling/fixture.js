"use strict";

module.exports = {
	/**
	 * @param {number=} size how many value and call declarations the run holds
	 * @returns {string} a function whose one var/call run holds a retained comment in its last call
	 */
	source(size) {
		const count = size === undefined ? 3 : size;
		/** @type {string[]} */
		const lines = [];
		for (let i = 0; i < count; i++) {
			lines.push(`var value${i} = input;`);
			lines.push(
				i === count - 1
					? `var result${i} = sink.push(/*! kept */ value${i});`
					: `var result${i} = sink.push(value${i});`
			);
		}
		return `function run(input, sink) {
${lines.join("\n")}
return sink;
}
console.log(run(1, []).length);`;
	}
};
