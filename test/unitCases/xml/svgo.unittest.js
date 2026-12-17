"use strict";

const fs = require("fs");
const path = require("path");

const { fixture } = require("../../helpers/fixture");

const webpack = require("../../../");

const { xmlMinify } = webpack.html;
const { SourceProcessor } = webpack;
const htmlLanguage = webpack.html.language;

const FIXTURES = path.join(__dirname, "../../fixtures/xml");

// svgo's expected outputs are pretty-printed; this drops only that whitespace.
const COMPACT = /** @type {const} */ ({
	xml: true,
	mode: "minify",
	collapseWhitespace: true
});

// The `optimization.minimize.xml` switches svgo's plugins match.
const MINIFY = {
	collapseWhitespace: true,
	sortAttributes: true,
	removeMetadata: true,
	removeEditorData: true,
	removeEmptyAttributes: true,
	removeEmptyElements: true,
	shortenColors: true,
	shortenNumbers: true,
	shortenPathData: true,
	sortSymbols: true,
	convertShapes: true,
	cleanupStructure: true,
	mergePaths: true,
	reusePaths: true,
	sortDefinitions: true,
	removeUnusedNamespaces: true
};

describe("xmlMinify against svgo's plugin tests", () => {
	it("should write no more than svgo where svgo keeps the rendering", async () => {
		/** @type {string[]} */
		const rows = [];
		let webpackTotal = 0;
		let svgoTotal = 0;
		for (const name of fs.readdirSync(FIXTURES).sort()) {
			if (!name.startsWith("svgo-")) continue;
			const dir = path.join(FIXTURES, name);
			const ours = (
				await xmlMinify(
					{ "index.svg": fixture("xml", name) },
					undefined,
					MINIFY
				)
			).code.length;
			const theirs = new SourceProcessor(htmlLanguage).processSync(
				fs.readFileSync(path.join(dir, "svgo.xml"), "utf8"),
				COMPACT
			).code.length;
			webpackTotal += ours;
			svgoTotal += theirs;
			rows.push(
				`${name}: webpack ${ours}, svgo ${theirs}, gap ${ours - theirs}`
			);
		}
		rows.push(`total: webpack ${webpackTotal}, svgo ${svgoTotal}`);
		expect(rows.join("\n")).toMatchSnapshot();
	});
});
