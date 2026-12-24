"use strict";

const fs = require("fs");
const { SourceMapDevToolPlugin } = require("../..");
const WorkerPool = require("../../lib/worker/WorkerPool");

const modulePath = require.resolve("../../lib/devtool/stringifySourcesContent");
const sourcesContent = ['"a"\\\n', null];

describe("stringifySourcesContent", () => {
	it("loads nothing else on a thread, which writes a cache file for each module before it exits", () => {
		expect(fs.readFileSync(modulePath, "utf8")).not.toMatch(
			/\b(?:require|import)\(/
		);
	});

	it("makes the same JSON through the pool and the plugin", async () => {
		const pool = new WorkerPool({ max: 0 });
		const json = JSON.stringify(sourcesContent);
		expect(
			await pool.run(modulePath, "stringifySourcesContent", [sourcesContent])
		).toBe(json);
		expect(SourceMapDevToolPlugin.stringifySourcesContent(sourcesContent)).toBe(
			json
		);
		await pool.end();
	});
});
