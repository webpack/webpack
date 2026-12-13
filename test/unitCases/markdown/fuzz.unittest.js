"use strict";

const { loadMarkdownReference } = require("../../helpers/markdownReference");
const { fuzzMarkdown } = require("../../helpers/markdownFuzz");

const testReference =
	Number(process.versions.node.split(".")[0]) >= 22 &&
	process.versions.bun === undefined &&
	process.versions.deno === undefined
		? describe
		: describe.skip;

testReference("Markdown differential fuzzing", () => {
	/** @type {Awaited<ReturnType<typeof loadMarkdownReference>>} */
	let reference;
	beforeAll(async () => {
		reference = await loadMarkdownReference();
	});
	for (const dialect of /** @type {const} */ (["commonmark", "gfm"])) {
		it(`preserves micromark trees and HTML for ${dialect}`, () => {
			fuzzMarkdown(reference, dialect);
		});
	}
});
