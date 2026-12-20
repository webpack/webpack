"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		const dir = options.output.path;
		const chunks = fs
			.readdirSync(dir)
			.filter((file) => file.endsWith(".mjs") && file !== "bundle0.mjs")
			.map((file) => ({
				file,
				content: fs.readFileSync(path.join(dir, file), "utf8")
			}));
		const chunksOf = (mark) =>
			chunks.filter(({ content }) => content.includes(mark));
		const chunkOf = (mark) => {
			const found = chunksOf(mark);
			expect(found).toHaveLength(1);
			return found[0];
		};
		// A script in a `noscript` never runs, so it gets no chunk, also where the
		// tree builder moves it out of a head `noscript`.
		expect(chunksOf("MARK_B")).toHaveLength(0);
		expect(chunksOf("MARK_N")).toHaveLength(0);
		chunkOf("MARK_A");
		chunkOf("MARK_D");
		// With scripting on the first `</noscript>`, even one in a comment, ends
		// it, so the script after it runs and joins the next one's run.
		expect(chunkOf("MARK_E").file).toBe(chunkOf("MARK_F").file);
	}
};
