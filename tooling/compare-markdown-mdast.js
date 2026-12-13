/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Local (not CI) comparison of webpack's markdown SoA tree against mdast
 * (`mdast-util-from-markdown` / micromark). Project ours with
 * `test/helpers/markdownMdast.js`, then print matches and first diffs.
 *
 *   node tooling/compare-markdown-mdast.js
 *   FIXTURE=soft-break node tooling/compare-markdown-mdast.js
 *   node tooling/compare-markdown-mdast.js path/to/file.md
 *
 * A fixture may ship `compare.json` with `{ "dialect": "gfm", "frontmatter": true }`
 * so the compare uses the same parse options and matching mdast extensions.
 *
 * Uses the transitive `mdast-util-from-markdown` already in the tree (remark /
 * eslint markdown). No comparison corpus install.
 */

const fs = require("fs");
const path = require("path");
/* eslint-disable import-x/no-extraneous-dependencies -- transitive via remark / eslint markdown; local compare only */
const { fromMarkdown } = require("mdast-util-from-markdown");
const { frontmatterFromMarkdown } = require("mdast-util-frontmatter");
const { gfmFromMarkdown } = require("mdast-util-gfm");
const { frontmatter } = require("micromark-extension-frontmatter");
const { gfm } = require("micromark-extension-gfm");
/* eslint-enable import-x/no-extraneous-dependencies */
const {
	mdastDigest,
	mdastEqual,
	mdastFirstDiff,
	toMdast
} = require("../test/helpers/markdownMdast");

const ROOT = path.resolve(__dirname, "..");
const FIXTURES = path.join(ROOT, "test/fixtures/markdown");

/**
 * @param {string} message a line
 * @returns {void}
 */
const log = (message) => {
	process.stdout.write(`${message}\n`);
};

/**
 * Every `index.md` under the markdown fixtures directory.
 * @returns {string[]} absolute paths
 */
const collectFixtures = () => {
	/** @type {string[]} */
	const out = [];
	if (!fs.existsSync(FIXTURES)) return out;
	for (const name of fs.readdirSync(FIXTURES).sort()) {
		const file = path.join(FIXTURES, name, "index.md");
		if (fs.existsSync(file)) out.push(file);
	}
	return out;
};

/**
 * @param {string} file an absolute path to index.md
 * @returns {{ dialect?: "commonmark" | "gfm", frontmatter?: boolean | "yaml" | "toml" | ("yaml" | "toml")[] }} parse options
 */
const readCompareOptions = (file) => {
	const compareFile = path.join(path.dirname(file), "compare.json");
	if (!fs.existsSync(compareFile)) return {};
	return /** @type {{ dialect?: "commonmark" | "gfm", frontmatter?: boolean | "yaml" | "toml" | ("yaml" | "toml")[] }} */ (
		JSON.parse(fs.readFileSync(compareFile, "utf8"))
	);
};

/**
 * @param {string} source markdown
 * @param {{ dialect?: "commonmark" | "gfm", frontmatter?: boolean | "yaml" | "toml" | ("yaml" | "toml")[] }} options parse options
 * @returns {import("mdast").Root} mdast from micromark
 */
const fromMarkdownWithOptions = (source, options) => {
	/** @type {import("micromark-util-types").Extension[]} */
	const extensions = [];
	/** @type {(import("mdast-util-from-markdown").Extension | import("mdast-util-from-markdown").Extension[])[]} */
	const mdastExtensions = [];
	if (options.frontmatter) {
		/** @type {import("micromark-extension-frontmatter").Options} */
		const matters =
			options.frontmatter === true
				? "yaml"
				: /** @type {import("micromark-extension-frontmatter").Options} */ (
						options.frontmatter
					);
		extensions.push(frontmatter(matters));
		mdastExtensions.push(frontmatterFromMarkdown(matters));
	}
	if (options.dialect === "gfm") {
		extensions.push(gfm());
		mdastExtensions.push(gfmFromMarkdown());
	}
	if (extensions.length === 0) return fromMarkdown(source);
	return fromMarkdown(source, {
		extensions,
		mdastExtensions
	});
};

/**
 * @param {string} file an absolute path
 * @returns {{ name: string, match: boolean, diff: string | null }} the row
 */
const compareFile = (file) => {
	const source = fs.readFileSync(file, "utf8");
	const options = readCompareOptions(file);
	const ours = toMdast(source, options);
	const theirs = fromMarkdownWithOptions(source, options);
	const match = mdastEqual(ours, theirs);
	const name = path.relative(ROOT, file);
	if (match) return { name, match: true, diff: null };
	const diff = mdastFirstDiff(ours, theirs);
	if (process.env.VERBOSE) {
		log(`--- ours (${name}) ---`);
		log(mdastDigest(ours).trimEnd());
		log(`--- mdast (${name}) ---`);
		log(mdastDigest(theirs).trimEnd());
	}
	return { name, match: false, diff };
};

const filter = process.env.FIXTURE || "";
/** @type {string[]} */
const files = [];
for (let i = 2; i < process.argv.length; i++) {
	files.push(path.resolve(process.argv[i]));
}
if (files.length === 0) {
	for (const file of collectFixtures()) {
		if (filter && !file.includes(filter)) continue;
		files.push(file);
	}
}

if (files.length === 0) {
	log("no markdown fixtures matched");
	process.exitCode = 1;
} else {
	let failed = 0;
	for (const file of files) {
		const row = compareFile(file);
		if (row.match) {
			log(`ok  ${row.name}`);
		} else {
			failed++;
			log(`FAIL ${row.name}`);
			log(`  ${row.diff}`);
		}
	}
	log(`${files.length - failed}/${files.length} matched mdast`);
	if (failed !== 0) process.exitCode = 1;
}
