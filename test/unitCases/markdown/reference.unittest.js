"use strict";

const fs = require("fs");
const path = require("path");
const { markdown } = require("webpack");
const { fixtures, unexplained } = require("../../helpers/fixture");
const {
	toMdast,
	mdastEqual,
	mdastFirstDiff
} = require("../../helpers/markdownMdast");

/** @typedef {import("../../../lib/markdown/syntax-parser").MarkdownParseOptions} MarkdownParseOptions */

// The reference packages are ESM and require a modern Node VM module loader.
const testReference =
	Number(process.versions.node.split(".")[0]) >= 22 &&
	process.versions.bun === undefined &&
	process.versions.deno === undefined
		? describe
		: describe.skip;

testReference("Markdown reference fidelity", () => {
	/** @type {(source: string, options: MarkdownParseOptions) => import("mdast").Root} */
	let parseReference = () => {
		throw new Error("Reference parser was not loaded");
	};

	beforeAll(async () => {
		const [mdast, gfmSyntax, gfmTree, matterSyntax, matterTree] =
			await Promise.all([
				import("mdast-util-from-markdown"),
				import("micromark-extension-gfm"),
				import("mdast-util-gfm"),
				import("micromark-extension-frontmatter"),
				import("mdast-util-frontmatter")
			]);
		parseReference = (source, options) => {
			const matters =
				options.frontmatter === true ? "yaml" : options.frontmatter;
			return mdast.fromMarkdown(source, {
				extensions: [
					...(options.dialect === "gfm" ? [gfmSyntax.gfm()] : []),
					...(matters ? [matterSyntax.frontmatter(matters)] : [])
				],
				mdastExtensions: [
					...(options.dialect === "gfm" ? [gfmTree.gfmFromMarkdown()] : []),
					...(matters ? [matterTree.frontmatterFromMarkdown(matters)] : [])
				]
			});
		};
	});

	for (const { name, dir, source, expected } of fixtures("markdown")) {
		const compare = path.join(dir, "compare.json");
		const options = /** @type {MarkdownParseOptions} */ (
			fs.existsSync(compare) ? JSON.parse(fs.readFileSync(compare, "utf8")) : {}
		);
		it(`${name} matches the reference parser`, () => {
			const actual = toMdast(source, options);
			const reference = parseReference(source, options);
			const diff = mdastFirstDiff(actual, reference);
			expect(
				unexplained(
					diff === null
						? []
						: [
								{
									preset: "reference",
									report: {
										relation: "reference",
										what: "parses otherwise",
										repro: diff
									}
								}
							],
					expected.filter((entry) => entry.relation === "reference"),
					source
				)
			).toEqual([]);
		});
		it(`${name} preserves the reference meaning when printed`, () => {
			const { code } = new markdown.syntax.SourceProcessor().process(source, {
				mode: "beautify",
				...options
			});
			expect(
				mdastEqual(
					parseReference(code, options),
					parseReference(source, options)
				)
			).toBe(true);
		});
	}
});
