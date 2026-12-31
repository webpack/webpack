"use strict";

const fs = require("node:fs");
const path = require("node:path");

const IGNORED = new Set(["dist", "node_modules", "runtime", "scripts", "test"]);

/**
 * The folders of the project that hold source files.
 * @param {string} root the project directory
 * @returns {string[]} absolute paths
 */
const getSourceDirectories = (root) =>
	fs
		.readdirSync(root, { withFileTypes: true })
		.filter(
			(entry) =>
				entry.isDirectory() &&
				!IGNORED.has(entry.name) &&
				!entry.name.startsWith(".")
		)
		.map((entry) => path.join(root, entry.name));

/**
 * An async component only works on the server, so that makes a page a server component.
 * @param {string} key the file: `./app/feed.tsx`
 * @param {string} source its content
 * @returns {boolean} true for a page or layout with `export default async`
 */
const isServerComponentRoute = (key, source) =>
	/^\.\/app\/.*\.[jt]sx?$/.test(key) &&
	!/\+(?:api|html|middleware|native-intent)\.[^/]+$/.test(key) &&
	/^export default async\b/m.test(source);

/**
 * Finds the files with a directive, keyed the way Expo's Babel preset names them.
 * @param {string} root the project directory
 * @param {"use client" | "use server"} directive the directive; server component pages count as "use server"
 * @returns {Map<string, string>} `./components/ui.tsx` -> absolute path
 */
const findDirectiveFiles = (root, directive) => {
	// "use server" may also stand inside a function
	const start = directive === "use client" ? "^\\s*(?://.*\\s*|/\\*[^]*?\\*/\\s*)*" : "^\\s*";
	const pattern = new RegExp(
		`${start}["']${directive}["']`,
		directive === "use client" ? "" : "m"
	);
	/** @type {Map<string, string>} */
	const files = new Map();
	for (const directory of getSourceDirectories(root)) {
		for (const name of /** @type {string[]} */ (
			fs.readdirSync(directory, { recursive: true })
		)) {
			const file = path.join(directory, name);
			if (!/\.[jt]sx?$/.test(file) || /\.d\.ts$/.test(file)) continue;
			const key = `./${path.relative(root, file).split(path.sep).join("/")}`;
			const source = fs.readFileSync(file, "utf8");
			if (
				pattern.test(source) ||
				(directive === "use server" && isServerComponentRoute(key, source))
			) {
				files.set(key, file);
			}
		}
	}
	return files;
};

module.exports = { findDirectiveFiles, getSourceDirectories, isServerComponentRoute };
