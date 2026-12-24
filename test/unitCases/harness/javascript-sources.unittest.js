"use strict";

const fs = require("fs");
const path = require("path");
const { scopeFindings } = require("../../helpers/scopeAgreement");
const {
	preparsedReports
} = require("../../helpers/syntaxInvariants/javascriptReadings");

const ROOT = path.resolve(__dirname, "../../..");

/**
 * @param {string} directory a directory under the repository
 * @returns {string[]} the `.js` files in it, recursively
 */
const filesIn = (directory) =>
	fs
		.readdirSync(path.join(ROOT, directory), { withFileTypes: true })
		.flatMap((entry) => {
			const file = path.join(directory, entry.name);
			if (entry.isDirectory()) return filesIn(file);
			return entry.name.endsWith(".js") ? [file] : [];
		});

/**
 * Expects a relation to report nothing over each file of a directory.
 * @template T
 * @param {string} directory a directory under the repository
 * @param {(source: string) => T[]} relation the relation
 * @returns {void}
 */
const expectNone = (directory, relation) => {
	const files = filesIn(directory);
	expect(files.length).toBeGreaterThan(0);
	for (const file of files) {
		const reports = relation(fs.readFileSync(path.join(ROOT, file), "utf8"));
		expect({ file, reports }).toEqual({ file, reports: [] });
	}
};

// The invariants hold every fixture to these; code people wrote is longer and
// uses features together.
describe("JavaScript relations over the repository's sources", () => {
	it.each(["lib", "hot", "tooling"])(
		"scopes %s/ as eslint-scope does",
		(directory) => {
			expectNone(directory, (source) => scopeFindings(source, "module"));
		}
	);

	it.each(["lib/javascript", "lib/dependencies", "test/cases/parsing"])(
		"reads %s/ alike from a source and its objects",
		(directory) => {
			expectNone(directory, preparsedReports);
		}
	);
});
