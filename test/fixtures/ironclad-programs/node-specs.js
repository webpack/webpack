"use strict";

// Each entry of a generated table split into parts, as the syntax tree reads
// `NODE_FIELDS`: a loop over `c ? [] : text.split(" ")`, made for the loop.

/** @type {Record<string, string>} */
const FIELDS = { A: "x y", B: "", C: "z" };

/**
 * @returns {string} the parts
 */
const parts = () => {
	let out = "";
	for (const name of Object.keys(FIELDS)) {
		const spec = FIELDS[name];
		for (const part of spec === "" ? [] : spec.split(" ")) out += `${name}${part},`;
	}
	return out;
};

module.exports = { parts };
