"use strict";

const NAMES = 1972;

/**
 * @returns {string} a function needing as many two-character names as 30 letters open, `do`, `if` and `in` among them
 */
const source = () => {
	let js = "globalThis.total = function (seed) {\nvar v0 = seed";
	for (let i = 1; i < NAMES; i++) js += `,\nv${i} = seed`;
	return `${js};\nreturn v0 + v${NAMES - 1};\n};\n`;
};

/**
 * @param {{ code: string }} result what the printer returned
 * @returns {{ pairs: number, letters: number }} how many two-character names it declares, and how many letters open them
 */
const check = (result) => {
	const pairs = result.code.match(/(?<![\w$])[\w$]{2}(?==e[,;])/g) || [];
	return {
		pairs: pairs.length,
		letters: new Set(pairs.map((name) => name[0])).size
	};
};

module.exports = { source, check };
