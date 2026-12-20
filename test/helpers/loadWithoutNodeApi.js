"use strict";

/**
 * Loads a fresh copy of a module while `process.versions.node` is missing, as in a browser.
 * @template T
 * @param {() => T} load requires the module
 * @returns {T} the module, evaluated without the Node.js API
 */
module.exports = (load) => {
	const descriptor =
		/** @type {PropertyDescriptor} */
		(Object.getOwnPropertyDescriptor(process, "versions"));
	Object.defineProperty(process, "versions", { value: {}, configurable: true });
	try {
		/** @type {T | undefined} */
		let loaded;
		jest.isolateModules(() => {
			loaded = load();
		});
		return /** @type {T} */ (loaded);
	} finally {
		Object.defineProperty(process, "versions", descriptor);
	}
};
