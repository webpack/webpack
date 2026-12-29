"use strict";

const NAMES = 3600;

/**
 * @returns {string} a function with more variables than there are names of two characters
 */
const source = () => {
	let js = "globalThis.total = function (seed) {\nvar v0 = seed";
	for (let i = 1; i < NAMES; i++) js += `,\nv${i} = seed`;
	return `${js};\nreturn v0 + v${NAMES - 1};\n};\n`;
};

/**
 * @param {{ code: string }} result what the printer returned
 * @returns {{ names: number, longest: number }} how many distinct names it declares, and the longest one's length
 */
const check = (result) => {
	const names = new Set(result.code.match(/[\w$]+(?==e[,;])/g));
	return {
		names: names.size,
		longest: Math.max(...[...names].map((name) => name.length))
	};
};

module.exports = { source, check };
