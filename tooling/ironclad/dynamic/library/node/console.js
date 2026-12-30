/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `console`: values as `util.inspect` writes them, to the two outputs.
 */

const { formatWithOptions, inspect } = require("./inspect");
const { STANDARD_ERROR, encode, give } = require("./system");

let indentation = "";
/** @type {Map<string, number>} */
const counts = new Map();
/** @type {Map<string, number>} */
const timers = new Map();

/**
 * @param {string} text what is written
 * @returns {string} it, as deep as the groups around it
 */
const indent = (text) =>
	indentation === ""
		? text
		: indentation + text.replace(/\n/g, `\n${indentation}`);

/**
 * @param {unknown[]} args a format and what goes in it, or any values
 * @returns {void}
 */
const writeOutput = (...args) => {
	runtime.print(indent(formatWithOptions({}, ...args)));
};

/**
 * @param {unknown[]} args a format and what goes in it, or any values
 * @returns {void}
 */
const writeError = (...args) => {
	give(
		STANDARD_ERROR,
		"",
		encode(`${indent(formatWithOptions({}, ...args))}\n`)
	);
};

/**
 * @param {string} label a timer
 * @returns {string} how long it has run
 */
const elapsed = (label) => {
	const time = runtime.now() - /** @type {number} */ (timers.get(label));
	return time >= 1000 ? `${(time / 1000).toFixed(3)}s` : `${time}ms`;
};

const group = (/** @type {unknown[]} */ ...args) => {
	if (args.length > 0) writeOutput(...args);
	indentation += "  ";
};

const console = {
	log: writeOutput,
	warn: writeError,
	dir: (/** @type {unknown} */ value, /** @type {object} */ options) => {
		runtime.print(indent(inspect(value, { customInspect: false, ...options })));
	},
	time: (/** @type {string} */ label = "default") => {
		timers.set(`${label}`, runtime.now());
	},
	timeEnd: (/** @type {string} */ label = "default") => {
		if (!timers.has(`${label}`)) return;
		writeOutput(`${label}: ${elapsed(`${label}`)}`);
		timers.delete(`${label}`);
	},
	timeLog: (/** @type {string} */ label = "default", ...args) => {
		if (timers.has(`${label}`)) {
			writeOutput(`${label}: ${elapsed(`${label}`)}`, ...args);
		}
	},
	trace: (/** @type {unknown[]} */ ...args) => {
		writeError(
			args.length > 0 ? `Trace: ${formatWithOptions({}, ...args)}` : "Trace"
		);
	},
	assert: (/** @type {unknown} */ value, /** @type {unknown[]} */ ...args) => {
		if (value) return;
		if (typeof args[0] === "string") {
			args[0] = `Assertion failed: ${args[0]}`;
		} else {
			args.unshift(args.length > 0 ? "Assertion failed:" : "Assertion failed");
		}
		writeError(...args);
	},
	count: (/** @type {string} */ label = "default") => {
		const count = (counts.get(`${label}`) || 0) + 1;
		counts.set(`${label}`, count);
		writeOutput(`${label}: ${count}`);
	},
	countReset: (/** @type {string} */ label = "default") => {
		counts.delete(`${label}`);
	},
	group,
	groupCollapsed: group,
	groupEnd: () => {
		indentation = indentation.slice(0, -2);
	},
	table: (/** @type {unknown} */ data) => {
		if (data === null || typeof data !== "object") {
			writeOutput(data);
			return;
		}
		writeOutput(tableOf(data));
	},
	info: writeOutput,
	debug: writeOutput,
	error: writeError,
	dirxml: writeOutput,
	// Of the inspector's, there being none.
	profile() {},
	profileEnd() {},
	timeStamp() {},
	createTask: () => ({
		run: (/** @type {() => unknown} */ callback) => callback()
	})
};

/**
 * @param {object} data rows, by their names
 * @returns {string} them in a table
 */
const tableOf = (data) => {
	const isMap = data instanceof Map;
	const rows =
		isMap || data instanceof Set
			? [...data].map((item, i) => [i, item])
			: Object.keys(data).map((key) => [key, data[key]]);
	const columns = [
		isMap || data instanceof Set ? "(iteration index)" : "(index)"
	];
	/** @type {string[][]} */
	const lines = rows.map(([key]) => [`${key}`]);
	const write = (/** @type {unknown} */ value) =>
		inspect(value, {
			maxArrayLength: 3,
			breakLength: Infinity,
			depth:
				value !== null &&
				typeof value === "object" &&
				!Array.isArray(value) &&
				Object.keys(value).length > 2
					? -1
					: 0
		});
	let hasValues = false;
	/** @type {string[]} */
	const values = rows.map(() => "");
	for (const [i, [, row]] of rows.entries()) {
		if (
			row === null ||
			(typeof row !== "object" && typeof row !== "function")
		) {
			hasValues = true;
			values[i] = write(row);
			continue;
		}
		for (const key of Object.keys(row)) {
			let at = columns.indexOf(key, 1);
			if (at === -1) at = columns.push(key) - 1;
			lines[i][at] = write(row[key]);
		}
	}
	if (hasValues) {
		columns.push("Values");
		for (const [i, value] of values.entries()) {
			lines[i][columns.length - 1] = value;
		}
	}
	const widths = columns.map(
		(name, i) =>
			Math.max(name.length, ...lines.map((line) => (line[i] || "").length)) + 2
	);
	const rule = (
		/** @type {string} */ first,
		/** @type {string} */ middle,
		/** @type {string} */ last
	) => first + widths.map((width) => "─".repeat(width)).join(middle) + last;
	const row = (/** @type {string[]} */ cells) =>
		`│${widths.map((width, i) => ` ${cells[i] || ""}`.padEnd(width)).join("│")}│`;
	return [
		rule("┌", "┬", "┐"),
		row(columns),
		rule("├", "┼", "┤"),
		...lines.map(row),
		rule("└", "┴", "┘")
	].join("\n");
};

module.exports = console;
