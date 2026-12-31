"use strict";

const { execFileSync } = require("child_process");

/** @import { JsonObject, JsonValue } from "../../lib/fs/fs.js" */

const [major, minor] = process.versions.node.split(".").map(Number);

/**
 * @returns {boolean} whether this runtime runs typescript-eslint's parser, by its `engines.node`
 */
const supportsTypescriptEstree = () =>
	process.versions.bun === undefined &&
	process.versions.deno === undefined &&
	((major === 18 && minor >= 18) ||
		(major === 20 && minor >= 9) ||
		(major === 21 && minor >= 1) ||
		major >= 22);

// WHY: typescript-estree reads `typescript`'s JavaScript API, which TypeScript 7
// has none of. A process of its own maps that name to version 6, where Jest's
// module registry gives no way to for one package alone.
const SCRIPT = `
const Module = require("module");
const resolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
	return resolve.call(this, request === "typescript" ? ${JSON.stringify(
		require.resolve("typescript6")
	)} : request, ...rest);
};
const { parse } = Module.createRequire(${JSON.stringify(__filename)})("@typescript-eslint/typescript-estree");
const { sources, jsx } = JSON.parse(require("fs").readFileSync(0, "utf8"));
const trees = sources.map((source) => {
	try {
		return parse(source, { range: true, jsx, suppressDeprecatedPropertyWarnings: true });
	} catch (_err) {
		return null;
	}
});
process.stdout.write(JSON.stringify(trees, (key, value) =>
	typeof value === "bigint" ? value + "n" : value instanceof RegExp ? { regexp: value.source, flags: value.flags } : value
));
`;

/**
 * @param {string[]} sources TypeScript modules
 * @param {boolean=} jsx whether to read each as a `.tsx` file
 * @returns {(JsonObject | null)[]} each one's program as typescript-eslint reads it, null where it refuses it
 */
const typescriptEstree = (sources, jsx = false) =>
	JSON.parse(
		execFileSync(process.execPath, ["-e", SCRIPT], {
			input: JSON.stringify({ sources, jsx }),
			encoding: "utf8",
			maxBuffer: 1 << 28
		})
	);

// How a node says where it is, and what webpack's parser reads none of.
const SKIPPED = new Set(["start", "end", "range", "loc", "decorators"]);

/**
 * A tree with what both parsers say of it: a field absent, null, false or an
 * empty list is the same answer. A template's text starts past its delimiter,
 * as ESTree's own parsers have it and typescript-eslint does not.
 * @param {JsonValue | undefined} value a plain tree
 * @returns {JsonValue | undefined} it, each node's range under `at`
 */
const normalizeTree = (value) => {
	if (Array.isArray(value)) {
		return value.map((item) => {
			const normal = normalizeTree(item);
			return /** @type {JsonValue} */ (normal === undefined ? null : normal);
		});
	}
	if (value === null || value === undefined || value === false) {
		return undefined;
	}
	if (typeof value !== "object") return value;
	/** @type {JsonObject} */
	const normal = {};
	if (typeof value.type === "string" && value.type !== "TemplateElement") {
		normal.at = value.range || [value.start || 0, value.end || 0];
	}
	for (const key of Object.keys(value)) {
		if (SKIPPED.has(key)) continue;
		const field = normalizeTree(value[key]);
		if (field === undefined || (Array.isArray(field) && field.length === 0)) {
			continue;
		}
		normal[key] = field;
	}
	return normal;
};

module.exports = {
	normalizeTree,
	supportsTypescriptEstree,
	typescriptEstree
};
