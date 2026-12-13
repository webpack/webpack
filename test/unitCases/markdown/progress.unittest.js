"use strict";

const { spawnSync } = require("child_process");
const path = require("path");
const { fixture } = require("../../helpers/fixture");

/** @import { JsonValue } from "../../helpers/fixture.js" */

/** @type {[string, number, number][]} */
const cases = [
	["review-list-thematic-progress", 1, 1],
	["review-list-thematic-star-progress", 1, 1],
	["review-list-thematic-underscore-progress", 1, 1],
	["review-list-thematic-root-boundary", 1, 2],
	["review-list-nested-control", 0, 2],
	["review-list-setext-control", 0, 1]
];

describe("Markdown tokenizer progress", () => {
	it.each(cases)(
		"finishes and classifies %s",
		(name, thematicBreaks, lists) => {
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
				lists
			});
		},
		10000
	);
});
