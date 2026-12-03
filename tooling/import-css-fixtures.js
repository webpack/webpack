/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// Copies css-tree's and postcss-parser-tests' CSS inputs into
// `test/fixtures/css/{css-tree,postcss-parser-tests}-*`, each as `index.css`,
// skipping an input another CSS fixture already holds.
//
//   git clone --depth 1 https://github.com/csstree/csstree <css-tree>
//   git clone --depth 1 https://github.com/postcss/postcss-parser-tests <postcss>
//   node tooling/import-css-fixtures.js <css-tree> <postcss>

/** @import { JsonValue } from "../lib/fs/fs.js" */
const { execFileSync } = require("child_process");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const FIXTURES = path.join(__dirname, "../test/fixtures/css");
const SOURCES = ["css-tree", "postcss-parser-tests"];

/**
 * css-tree parses each `fixtures/ast/<context>` input as that part of a
 * stylesheet; these wrap one into a whole stylesheet.
 * @type {Record<string, (source: string, options: Record<string, string>) => string>}
 */
const CONTEXTS = {
	stylesheet: (source) => source,
	rule: (source) => source,
	atrule: (source) => source,
	block: (source) => `a${source}`,
	declarationList: (source) => `a{${source}}`,
	declaration: (source) => `a{${source}}`,
	value: (source, options) => `a{${options.property || "p"}:${source}}`,
	selector: (source) => `${source}{color:red}`,
	selectorList: (source) => `${source}{color:red}`,
	mediaQuery: (source) => `@media ${source}{}`,
	atrulePrelude: (source, options) => `@${options.atrule || "foo"} ${source}{}`
};

/**
 * @param {string} name a camelCase name
 * @returns {string} it in kebab case
 */
const kebab = (name) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/**
 * @param {string} dir a checkout
 * @returns {string} its commit
 */
const commitOf = (dir) =>
	execFileSync("git", ["-C", dir, "rev-parse", "HEAD"], {
		encoding: "utf8"
	}).trim();

/**
 * @param {string} dir a directory
 * @returns {string[]} every file under it, sorted
 */
const filesIn = (dir) => {
	/** @type {string[]} */
	const out = [];
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const file = path.join(dir, entry.name);
		if (entry.isDirectory()) out.push(...filesIn(file));
		else out.push(file);
	}
	return out.sort();
};

/**
 * A css-tree `fixtures/ast` test: an input and the options it parses with.
 * @typedef {object} AstTest
 * @property {string} source the input
 * @property {Record<string, string>=} options its parse options
 */

/**
 * A css-tree `fixtures/tokenize` file: inputs that tokenize, and ones that do not.
 * @typedef {object} TokenizeFixture
 * @property {(string | { value: string })[]=} valid inputs that tokenize
 * @property {(string | { value: string })[]=} invalid inputs that do not
 */

/**
 * A css-tree `fixtures/definition-syntax-match` test: values a definition matches, and does not.
 * @typedef {object} MatchTest
 * @property {string[]=} valid values it matches
 * @property {string[]=} invalid values it does not
 * @property {Record<string, JsonValue>=} matchResult the match tree of each value
 */

/**
 * @template T
 * @param {string} file a JSON file
 * @returns {T} its contents, as the fixture format gives them
 */
const readJson = (file) =>
	/** @type {T} */ (JSON.parse(fs.readFileSync(file, "utf8")));

/**
 * @param {string} text an input
 * @returns {string} its first twelve SHA-1 hex digits
 */
const hash = (text) =>
	crypto.createHash("sha1").update(text).digest("hex").slice(0, 12);

/**
 * @param {string} root a css-tree checkout
 * @returns {[string, string][]} each input, as its fixture name and stylesheet
 */
const cssTree = (root) => {
	/** @type {[string, string][]} */
	const out = [];
	const fixtures = path.join(root, "fixtures");
	const ast = path.join(fixtures, "ast");
	for (const context of fs.readdirSync(ast).sort()) {
		const wrap = CONTEXTS[context];
		if (wrap === undefined) throw new Error(`unknown context ${context}`);
		for (const file of filesIn(path.join(ast, context))) {
			/** @type {Record<string, AstTest | AstTest[]>} */
			const tests = readJson(file);
			for (const value of Object.values(tests)) {
				for (const test of Array.isArray(value) ? value : [value]) {
					const css = wrap(test.source, test.options || {});
					out.push([`css-tree-${kebab(context)}-${hash(css)}`, css]);
				}
			}
		}
	}
	for (const file of filesIn(path.join(fixtures, "tokenize"))) {
		/** @type {TokenizeFixture} */
		const tests = readJson(file);
		for (const test of [...(tests.valid || []), ...(tests.invalid || [])]) {
			const css = typeof test === "string" ? test : test.value;
			out.push([`css-tree-tokenize-${hash(css)}`, css]);
		}
	}
	// Values matched against a value definition, each as a declaration's.
	for (const file of filesIn(path.join(fixtures, "definition-syntax-match"))) {
		/** @type {Record<string, MatchTest>} */
		const tests = readJson(file);
		for (const test of Object.values(tests)) {
			const values = [
				...(test.valid || []),
				...(test.invalid || []),
				...Object.keys(test.matchResult || {})
			];
			for (const value of values) {
				const css = `a{p:${value}}`;
				out.push([`css-tree-match-${hash(css)}`, css]);
			}
		}
	}
	for (const file of [
		path.join(fixtures, "stringify.css"),
		...filesIn(path.join(fixtures, "sourceMaps"))
	]) {
		const css = fs.readFileSync(file, "utf8");
		out.push([`css-tree-${path.basename(file, ".css")}`, css]);
	}
	return out;
};

/**
 * @param {string} root a postcss-parser-tests checkout
 * @returns {[string, string][]} each input, as its fixture name and stylesheet
 */
const postcssParserTests = (root) => {
	/** @type {[string, string][]} */
	const out = [];
	const cases = path.join(root, "cases");
	for (const file of fs.readdirSync(cases).sort()) {
		if (!file.endsWith(".css")) continue;
		const css = fs.readFileSync(path.join(cases, file), "utf8");
		out.push([`postcss-parser-tests-${path.basename(file, ".css")}`, css]);
	}
	/** @type {Record<string, string>} */
	const extraCases = readJson(path.join(root, "extra-cases.json"));
	for (const [name, css] of Object.entries(extraCases)) {
		out.push([`postcss-parser-tests-${name}`, css]);
	}
	return out;
};

/**
 * @param {string} name a source's name
 * @param {string} root its checkout
 * @param {string} intro what its README says first
 * @returns {void}
 */
const writeShared = (name, root, intro) => {
	const dir = path.join(FIXTURES, "_shared", name);
	fs.mkdirSync(dir, { recursive: true });
	fs.copyFileSync(path.join(root, "LICENSE"), path.join(dir, "LICENSE"));
	fs.writeFileSync(
		path.join(dir, "README.md"),
		`${intro.replace(
			"<commit>",
			commitOf(root)
		)}\nThe upstream MIT license is in \`LICENSE\`.\nCopied by \`tooling/import-css-fixtures.js\`.\n`
	);
};

const [treeRoot, postcssRoot] = process.argv.slice(2);
if (treeRoot === undefined || postcssRoot === undefined) {
	throw new Error(
		"usage: node tooling/import-css-fixtures.js <css-tree checkout> <postcss-parser-tests checkout>"
	);
}

/** @type {Set<string>} */
const seen = new Set();
for (const name of fs.readdirSync(FIXTURES)) {
	const dir = path.join(FIXTURES, name);
	if (SOURCES.some((source) => name.startsWith(`${source}-`))) {
		fs.rmSync(dir, { recursive: true });
		continue;
	}
	const index = path.join(dir, "index.css");
	if (fs.existsSync(index)) seen.add(fs.readFileSync(index, "utf8"));
}
let count = 0;
for (const [name, css] of [
	...cssTree(treeRoot),
	...postcssParserTests(postcssRoot)
]) {
	if (seen.has(css)) continue;
	seen.add(css);
	fs.mkdirSync(path.join(FIXTURES, name));
	fs.writeFileSync(path.join(FIXTURES, name, "index.css"), css);
	count++;
}
writeShared(
	"css-tree",
	treeRoot,
	"# css-tree CSS inputs\n\nThe `css-tree-*` fixtures are the distinct inputs of\n[css-tree](https://github.com/csstree/csstree)'s `fixtures/` at commit\n`<commit>`. An input css-tree parses as part of a stylesheet (a selector,\na value, a declaration, a media query, an at-rule prelude or a block) is\nwrapped into one, as `tooling/import-css-fixtures.js` shows; values from\n`definition-syntax-match` become a declaration's. Value definition grammars\nare not CSS and are left out.\n"
);
writeShared(
	"postcss-parser-tests",
	postcssRoot,
	"# postcss-parser-tests CSS inputs\n\nThe `postcss-parser-tests-*` fixtures are the distinct inputs of\n[postcss-parser-tests](https://github.com/postcss/postcss-parser-tests), the\ncases PostCSS's parser is tested against, at commit `<commit>`.\n"
);
console.log(`${count} fixtures`);
