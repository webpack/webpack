"use strict";

const fs = require("fs");
const path = require("path");

const bundle = path.resolve(__dirname, "bundle.js");

/**
 * @param {string} name the external's stats name fragment
 * @returns {RegExp} a deferred-import runtime call for that module's id
 */
const deferCall = (name) => {
	const module = __STATS__.modules.find((m) => m.name.includes(name));
	return new RegExp(`\\.zO\\((?:/\\*![^*]*\\*/\\s*)?${module.id}\\b`);
};

it("should generate a deferred runtime import for a sync external", () => {
	const content = fs.readFileSync(bundle, "utf-8");

	expect(content).toMatch(deferCall("sync-value"));
	// a minimizer drops the comments and renames the bindings
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(content).toContain(
			"/* deferred harmony import */ var ext_var_sync__WEBPACK_DEFERRED_IMPORTED_MODULE"
		);
		expect(content).toContain("__webpack_require__.zO(/*! ext-var-sync */");
	}
});

it("should not defer an already-async external", () => {
	const content = fs.readFileSync(bundle, "utf-8");

	expect(content).not.toMatch(deferCall("async-value"));
	// a minimizer drops the comments and renames the bindings
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(content).toContain(
			"/* harmony import */ var ext_promise_async__WEBPACK_IMPORTED_MODULE"
		);
		expect(content).not.toContain(
			"/* deferred harmony import */ var ext_promise_async"
		);
	}
	expect(content).not.toContain(
		"__webpack_require__.zO(/*! ext-promise-async */"
	);
});
