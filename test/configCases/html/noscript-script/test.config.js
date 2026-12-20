"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		const dir = options.output.path;
		const scripts = fs
			.readdirSync(dir)
			.filter((file) => file.endsWith(".js") && file !== "bundle0.js")
			.map((file) => fs.readFileSync(path.join(dir, file), "utf8"));
		const scriptsWith = (mark) =>
			scripts.filter((content) => content.includes(mark));
		// A script in a `noscript` never runs, so it gets no chunk.
		expect(scriptsWith("HEAD_MARK")).toHaveLength(0);
		expect(scriptsWith("BODY_MARK")).toHaveLength(0);
		expect(scriptsWith("MODULE_MARK")).toHaveLength(0);
		expect(scriptsWith("INLINE_MARK")).toHaveLength(0);
		expect(scriptsWith("MAIN_MARK")).toHaveLength(1);
	}
};
