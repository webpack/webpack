"use strict";

const { execFileSync } = require("child_process");
const path = require("path");
const { fixture } = require("../../helpers/fixture");

describe("Markdown tokenizer progress", () => {
	it("finishes nested thematic markers", () => {
		const dir = path.join(
			__dirname,
			"../../fixtures/markdown/review-list-thematic-progress"
		);
		const result = execFileSync(
			process.execPath,
			[path.join(dir, "tokenize.js"), path.join(dir, "index.md")],
			{
				cwd: path.resolve(__dirname, "../../.."),
				encoding: "utf8",
				timeout: 5000
			}
		);
		expect(Number(result)).toBe(
			fixture("markdown", "review-list-thematic-progress").length
		);
	}, 10000);
});
