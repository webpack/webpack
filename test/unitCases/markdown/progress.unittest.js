"use strict";

const { spawnSync } = require("child_process");
const path = require("path");
const { fixture } = require("../../helpers/fixture");

/** @import { JsonValue } from "../../helpers/fixture.js" */

/** @type {[string, number, number, number?][]} */
const cases = [
	["review-list-thematic-progress", 1, 1],
	["review-list-thematic-star-progress", 1, 1],
	["review-list-thematic-underscore-progress", 1, 1],
	["review-list-thematic-root-boundary", 1, 2],
	["review-list-nested-control", 0, 2],
	["review-list-setext-control", 0, 1],
	["review-list-fenced-thematic", 0, 1],
	["review-list-fenced-thematic-continuation", 1, 1],
	["review-list-html-thematic", 0, 1],
	["review-list-html-thematic-continuation", 1, 1],
	["review-list-html-explicit-thematic", 5, 1],
	["review-list-html-inline-control", 1, 1],
	["review-list-html-setext-control", 0, 1],
	["review-list-html-generic-thematic", 1, 1],
	["review-list-html-closed-control", 5, 1],
	["review-list-thematic-after-blank", 1, 1],
	["review-opaque-fence-inline", 0, 1, 2],
	["review-opaque-html-inline", 0, 1, 2]
];

describe("Markdown tokenizer progress", () => {
	it.each(cases)(
		"finishes and classifies %s",
		(name, thematicBreaks, lists, strong = 0) => {
			const root = path.resolve(__dirname, "../../..");
			const result = spawnSync(
				process.execPath,
				[
					path.join(
						root,
						"test/fixtures/markdown/review-list-thematic-progress/tokenize.js"
					),
					path.join(root, "test/fixtures/markdown", name, "index.md")
				],
				{ cwd: root, encoding: "utf8", timeout: 5000 }
			);
			expect(
				result.error === undefined ? undefined : result.error.message
			).toBeUndefined();
			expect(result.status).toBe(0);
			/** @type {JsonValue} */
			const parsed = JSON.parse(result.stdout);
			expect(parsed).toEqual({
				end: fixture("markdown", name).length,
				thematicBreaks,
				lists,
				strong
			});
		},
		10000
	);
});
