"use strict";

const DEPTH = 1000;

/**
 * @returns {string} a chain of `+`, of `?:`, of members, of `if`s and of labels, each 1000 deep
 */
const source = () => {
	let labels = "";
	for (let i = 0; i < DEPTH; i++) labels += `l${i}:`;
	return [
		`x=${"a+".repeat(DEPTH)}1;`,
		`y=${"a?b:".repeat(DEPTH)}c;`,
		`z=a${".b".repeat(DEPTH)};`,
		`${"if(a)".repeat(DEPTH)}g();`,
		`${labels}g();`
	].join("\n");
};

module.exports = { source };
