"use strict";

const { execFileSync } = require("child_process");

/** @import { JsxPluginOptions } from "../../lib/javascript/syntax-jsx-plugin.js" */

const [major, minor] = process.versions.node.split(".").map(Number);

/**
 * @returns {boolean} whether this runtime runs Babel 8, by its `engines.node`
 */
const supportsBabel = () =>
	process.versions.bun === undefined &&
	process.versions.deno === undefined &&
	((major === 22 && minor >= 18) ||
		(major === 24 && minor >= 11) ||
		major > 24);

// WHY: Babel ships ES modules alone, which Jest's module registry requires
// none of, so a process of its own loads them.
const SCRIPT = `
const load = require("module").createRequire(${JSON.stringify(__filename)});
const { transformSync } = load("@babel/core");
const plugins = require("module").createRequire(load.resolve("@babel/preset-react"));
const transform = plugins("@babel/plugin-transform-react-jsx").default;
const development = plugins("@babel/plugin-transform-react-jsx-development").default;
const units = JSON.parse(require("fs").readFileSync(0, "utf8"));
process.stdout.write(JSON.stringify(units.map(({ source, options: { development: isDevelopment, ...options } }) => {
	try {
		return transformSync(source, {
			babelrc: false,
			configFile: false,
			sourceType: "module",
			plugins: [[isDevelopment ? development : transform, options]]
		}).code;
	} catch (_err) {
		return null;
	}
})));
`;

/**
 * @param {{ source: string, options: JsxPluginOptions }[]} units JSX modules, and what their elements turn into
 * @returns {(string | null)[]} each one's code as Babel writes it, null where it refuses it
 */
const babelJsx = (units) =>
	JSON.parse(
		execFileSync(process.execPath, ["-e", SCRIPT], {
			input: JSON.stringify(units),
			encoding: "utf8",
			maxBuffer: 1 << 28
		})
	);

module.exports = { babelJsx, supportsBabel };
