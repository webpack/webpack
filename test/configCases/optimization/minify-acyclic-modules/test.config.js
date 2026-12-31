"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		for (const [index, { output }] of options.entries()) {
			const code = fs
				.readdirSync(output.path)
				.filter((file) => file.endsWith(`bundle${index}.js`))
				.map((file) => fs.readFileSync(path.join(output.path, file), "utf8"))
				.join("\n");
			// A module reading the module cache may reach any exports early.
			expect(/return"\[acyclic label\]"|\("acyclic label"\)/.test(code)).toBe(
				index < 2
			);
			expect(code).not.toContain('return"cyclic label"');
			expect(code).not.toContain("ACYCLIC_MODULE");
		}
	}
};
