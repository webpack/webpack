"use strict";

// From lib/graph/ModuleGraph.js: a borrowed `module` is still the same object,
// as `&T` is, to every comparison and lookup.
/** @type {InteriorMutable<Set<{ id: number }>>} */
const seen = new Set();
/** @type {InteriorMutable<Map<{ id: number }, number>>} */
const byModule = new Map();
/** @type {InteriorMutable<{ id: number }[]>} */
const order = [];

/**
 * @param {Borrowed<{ id: number }>} module the module
 * @param {Borrowed<{ module: { id: number } }>} connection a connection to it
 * @returns {number} how many ways it was recognized
 */
const recognize = (module, connection) => {
	/** @type {Mutable<number>} */
	let found = 0;
	if (connection.module === module) found++;
	if (!(connection.module !== module)) found++;
	if (Object.is(connection.module, module)) found++;
	if (seen.has(module) && byModule.get(module) === 1) found++;
	if (order.indexOf(module) === 0 && order.includes(module)) found++;
	switch (module) {
		case connection.module:
			found++;
			break;
	}
	return found;
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const module = { id: i };
		seen.add(module);
		byModule.set(module, 1);
		order.unshift(module);
		const found = recognize(module, { module });
		if (found !== 6) throw new Error(`recognized ${found} of 6 ways`);
	}
};

module.exports.dispose = () => {
	seen.clear();
	byModule.clear();
	order.length = 0;
};
