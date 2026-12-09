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
 * Uses the transitive `mdast-util-from-markdown` already in the tree (remark /
 * eslint markdown). No comparison corpus install.
 */

const fs = require("fs");
const path = require("path");
// eslint-disable-next-line import-x/no-extraneous-dependencies -- transitive via remark-parse / eslint markdown; local compare only
const { fromMarkdown } = require("mdast-util-from-markdown");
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
 * @param {string} file an absolute path
 * @returns {{ name: string, match: boolean, diff: string | null }} the row
 */
const compareFile = (file) => {
	const source = fs.readFileSync(file, "utf8");
	const ours = toMdast(source);
	const theirs = fromMarkdown(source);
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
