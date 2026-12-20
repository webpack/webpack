"use strict";

const path = require("path");
const fs = require("graceful-fs");
const { matchKindSnapshot } = require("../harness/snapshot");

/** @import { Configuration } from "../../" */
/** @import { StatsJsonValue } from "../../lib/stats/DefaultStatsFactoryPlugin.js" */

/**
 * A stats error or warning, a deprecation or an infrastructure log entry.
 * @typedef {Record<string, StatsJsonValue>} Item
 */
/** @typedef {{ [key: string]: RegExp }} ExpectedFields */
/**
 * What an expectation file lists per item: a RegExp for the message, a
 * RegExp per field, or several of these that all have to match.
 * @typedef {RegExp | ExpectedFields | ExpectedArray} Expected
 */
/** @typedef {Expected[]} ExpectedArray */
/** @typedef {Configuration | Configuration[]} Options */
/** @typedef {Expected[] | ((options: Options, run?: number) => Expected[])} ExpectationModule */
/** @typedef {(error: Error) => void} Done */
/** @typedef {"error" | "warning" | "deprecation" | "infrastructureLog"} Kind */
/** @typedef {{ errors?: Item[], warnings?: Item[], deprecations?: Item[], infrastructureLogs?: Item[], run?: number }} Items */

/**
 * @param {string} str string to escape for use in a RegExp
 * @returns {string} escaped string
 */
const quoteMeta = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Derives the webpack root directory from a test directory path.
 * @param {string} testDirectory absolute path to the test case directory
 * @returns {string} webpack root path, or empty string if not found
 */
const getWebpackRoot = (testDirectory) => {
	const idx = testDirectory.lastIndexOf(`${path.sep}test${path.sep}`);
	return idx !== -1 ? testDirectory.slice(0, idx) : "";
};

/**
 * Replaces absolute paths in a string with stable placeholders
 * so that snapshots are portable across machines.
 * @param {string} str the string to normalize
 * @param {string} testDirectory absolute path to the test case directory
 * @returns {string} normalized string
 */
const normalizeString = (str, testDirectory) => {
	if (!str) return str;
	str = str.replace(/\\/g, "/");
	const testDirNorm = testDirectory.replace(/\\/g, "/");
	const root = getWebpackRoot(testDirectory);
	const rootNorm = root ? root.replace(/\\/g, "/") : "";
	// Replace more-specific test dir first, then the broader root
	str = str.replace(new RegExp(quoteMeta(testDirNorm), "g"), "<TEST_DIR>");
	if (rootNorm) {
		str = str.replace(new RegExp(quoteMeta(rootNorm), "g"), "<WEBPACK_ROOT>");
		// Replace ancestor directories above webpack root.
		// The resolver walks up to the filesystem root looking for
		// node_modules, producing paths like /Users/x/node_modules.
		let ancestor = path.dirname(root);
		while (ancestor !== path.dirname(ancestor)) {
			str = str.replace(
				new RegExp(quoteMeta(ancestor.replace(/\\/g, "/")), "g"),
				"<ANCESTOR>"
			);
			ancestor = path.dirname(ancestor);
		}
	}
	// Normalize the output directory suite name (e.g. test/js/ConfigTestCases/
	// vs test/js/ConfigCacheTestCases/) so all suites produce identical snapshots.
	str = str.replace(/(<WEBPACK_ROOT>\/test\/js\/)[^/]+\//g, "$1<OUTPUT>/");
	// Strip stack trace lines — line numbers vary across Node.js versions
	// and between runs (e.g. processTicksAndRejections).
	str = str
		.split("\n")
		.filter((line) => !/^\s+at\s/.test(line))
		.join("\n")
		.replace(/\n{3,}/g, "\n\n")
		.trim();
	// Normalize engine-specific `JSON.parse` error text — V8's "Unexpected token …"
	// against JSC/Bun's "JSON Parse error: …" — so JSON type-import snapshots match
	// across runtimes. The acorn "(line:col)" errors are engine-independent.
	str = str.replace(
		/Module parse failed: (?:JSON Parse error:|Unexpected token "[^"]*" \(0x|Unexpected \S+ in JSON|Unexpected end of JSON input|Unexpected non-whitespace character after JSON)[\s\S]*?(?=\nYou may need an appropriate loader)/g,
		"Module parse failed: <JSON parse error>"
	);
	// Normalize JSC (Bun) magic-comment parse phrasing to the V8 form: JSC
	// quotes the token and appends "Expected …", V8 does neither.
	str = str.replace(/(Unexpected token) '([^']*)'\. Expected[^\n]*/g, "$1 $2");
	str = str.replace(/(Unexpected identifier)\. Expected[^\n]*/g, "$1");
	// Normalize "Unexpected token" messages — quoting and detail
	// format varies across Node.js versions (e.g. with/without quotes,
	// hex codes, trailing context).
	str = str.replace(/(Unexpected token) '([^']*)'$/gm, "$1 $2");
	str = str.replace(/(Unexpected token[^)]*\))[^\n]*(?:\n['"])?/g, "$1");
	return str;
};

/**
 * Serializes an array of error/warning objects into a normalized form
 * suitable for Jest snapshot matching. Absolute paths are replaced with
 * placeholders so snapshots stay stable across environments.
 * @param {Item[]} items stats errors or warnings from stats.toJson()
 * @param {string} testDirectory absolute path to the test case directory
 * @returns {string[]} normalized items for snapshot comparison
 */
const normalizeForSnapshot = (items, testDirectory) =>
	items.map(
		(item) =>
			normalizeString(/** @type {string} */ (item.message), testDirectory) || ""
	);

/**
 * @param {Expected} expected expected value or RegExp or array
 * @param {Item} actual actual value
 * @returns {boolean} whether actual matches expected
 */
const check = (expected, actual) => {
	if (expected instanceof RegExp) {
		expected = { message: expected };
	}
	if (Array.isArray(expected)) {
		return expected.every((e) => check(e, actual));
	}
	const fields = expected;
	return Object.keys(fields).every((key) => {
		let value = actual[key];
		if (typeof value === "object") {
			value = JSON.stringify(value);
		}
		// `test` reads its argument as a string, as `String(value)` does
		return fields[key].test(/** @type {string} */ (value));
	});
};

/**
 * @param {Item | Expected} object stats item or RegExp
 * @returns {string} explanation string
 */
const explain = (object) => {
	/** @type {[string, StatsJsonValue | Expected][]} */
	const entries =
		object instanceof RegExp
			? [["message", object]]
			: Array.isArray(object)
				? object.map((item, index) => [String(index), item])
				: Object.keys(object).map((key) => [key, object[key]]);
	return entries
		.map(([key, field]) => {
			let value = field;
			if (typeof value === "object" && !(value instanceof RegExp)) {
				value = JSON.stringify(value);
			}
			let msg = `${key} = ${value}`;
			if (key !== "stack" && key !== "details" && msg.length > 100) {
				msg = `${msg.slice(0, 97)}...`;
			}
			return msg;
		})
		.join("; ");
};

/**
 * @param {Item[]} actual actual items
 * @param {Expected[]} expected expected items
 * @param {string} kind error/warning/etc
 * @returns {string} diff string
 */
const diffItems = (actual, expected, kind) => {
	const tooMuch = [...actual];
	const missing = [...expected];
	for (let i = 0; i < missing.length; i++) {
		const current = missing[i];
		for (let j = 0; j < tooMuch.length; j++) {
			if (check(current, tooMuch[j])) {
				tooMuch.splice(j, 1);
				missing.splice(i, 1);
				i--;
				break;
			}
		}
	}
	/** @type {string[]} */
	const diff = [];
	if (missing.length > 0) {
		diff.push(`The following expected ${kind}s are missing:
${missing.map((item) => explain(item)).join("\n\n")}`);
	}
	if (tooMuch.length > 0) {
		diff.push(`The following ${kind}s are unexpected:
${tooMuch.map((item) => explain(item)).join("\n\n")}`);
	}
	return diff.join("\n\n");
};

/**
 * @overload
 * @param {string} testDirectory test directory
 * @param {Items} object stats object
 * @param {Kind} kind error/warning/etc
 * @param {string} upperCaseKind kind as written in a message
 * @param {Options} options options
 * @param {Done} done done callback
 * @returns {boolean | undefined} true if expectation failed
 */
/**
 * @overload
 * @param {string} testDirectory test directory
 * @param {Items} object stats object
 * @param {Kind} kind error/warning/etc
 * @param {string} filename name of the expectation file, without `.js`
 * @param {string} upperCaseKind kind as written in a message
 * @param {Options} options options
 * @param {Done} done done callback
 * @returns {boolean | undefined} true if expectation failed
 */
/**
 * @param {string} testDirectory test directory
 * @param {Items} object stats object
 * @param {Kind} kind error/warning/etc
 * @param {string} filename filename or upperCaseKind when 6-arg form
 * @param {string | Options} upperCaseKind upperCaseKind or options when 6-arg form
 * @param {Options | Done} options options or done when 6-arg form
 * @param {Done=} done done callback
 * @returns {boolean | undefined} true if expectation failed
 */
function checkArrayExpectation(
	testDirectory,
	object,
	kind,
	filename,
	upperCaseKind,
	options,
	done
) {
	// Without `filename` every later argument comes one place earlier.
	const shifted = !done;
	const file = shifted ? `${kind}s` : filename;
	const upper = shifted ? filename : /** @type {string} */ (upperCaseKind);
	const opts = /** @type {Options} */ (shifted ? upperCaseKind : options);
	const fail = /** @type {Done} */ (shifted ? options : done);
	const array = /** @type {Item[]} */ (object[`${kind}s`]);
	if (fs.existsSync(path.join(testDirectory, `${file}.js`))) {
		const expectedFilename = path.join(testDirectory, `${file}.js`);

		/** @type {ExpectationModule} */
		const expectation = require(expectedFilename);

		const expected =
			typeof expectation === "function"
				? expectation(opts, object.run)
				: expectation;
		const diff = diffItems(array, expected, kind);
		if (diff) {
			return (
				fail(
					new Error(
						`${upper}s mismatch (${array.length} actual, ${expected.length} expected):\n\n${diff}\n\nCheck expected ${kind}s: ${expectedFilename}`
					)
				),
				true
			);
		}
	} else if (array.length > 0) {
		if (kind === "error" || kind === "warning") {
			// Snapshot-based matching when no expectation file exists.
			// Uses a dedicated snap file per kind (e.g. errors.snap)
			// with a stable key shared across all test suites.
			try {
				const normalized = normalizeForSnapshot(array, testDirectory);
				matchKindSnapshot(testDirectory, file, normalized);
			} catch (err) {
				return (fail(/** @type {Error} */ (err)), true);
			}
		} else {
			return (
				fail(
					new Error(
						`${upper}s while compiling:\n\n${array.map(explain).join("\n\n")}`
					)
				),
				true
			);
		}
	}
}

module.exports = checkArrayExpectation;
