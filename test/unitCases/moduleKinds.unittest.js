"use strict";

const fs = require("fs");
const path = require("path");
const Module = require("../../lib/module/Module");

const lib = path.resolve(__dirname, "../../lib");

/**
 * @param {string} directory a directory
 * @returns {string[]} the files named after a module class below it
 */
const findModuleFiles = (directory) => {
	/** @type {string[]} */
	const files = [];
	for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
		const file = path.join(directory, entry.name);
		if (entry.isDirectory()) files.push(...findModuleFiles(file));
		else if (entry.name.endsWith("Module.js")) files.push(file);
	}
	return files;
};

describe("module kinds", () => {
	it("should have every module class of webpack declare a kind", () => {
		/** @type {string[]} */
		const missing = [];
		let checked = 0;
		for (const file of findModuleFiles(lib)) {
			/** @type {typeof Module} */
			const moduleClass = require(file);
			if (
				typeof moduleClass !== "function" ||
				!(moduleClass.prototype instanceof Module)
			) {
				continue;
			}
			checked++;
			// a module without one counts as a plugin's, which watch rebuilds keep
			if (moduleClass.KINDS.size === 0) missing.push(path.relative(lib, file));
		}
		expect(missing).toEqual([]);
		expect(checked).toBeGreaterThan(10);
	});
});
