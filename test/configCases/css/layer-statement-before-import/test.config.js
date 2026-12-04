"use strict";

const fs = require("fs");
const path = require("path");
const { SourceMapSource } = require("webpack-sources");

module.exports = {
	afterExecute(options) {
		const [linkOptions] = Array.isArray(options) ? options : [options];
		const ungrouped = path.join(
			linkOptions.output.path,
			"link.development.ungrouped.css"
		);
		expect(fs.readFileSync(ungrouped, "utf8")).toContain("@layer a, c;");
		const file = path.join(
			linkOptions.output.path,
			"link.development.main.css"
		);
		const css = fs.readFileSync(file, "utf8");
		const lines = css.split("\n");
		const line = lines.findIndex((line) => /@layer a,\s*c;/.test(line));
		expect(line).toBeGreaterThanOrEqual(0);
		const column = lines[line].indexOf("@layer a,");
		const map = JSON.parse(fs.readFileSync(`${file}.map`, "utf8"));
		const sources = [];
		const positions = [];
		new SourceMapSource(css, file, map).streamChunks(
			{ columns: true },
			(
				_,
				generatedLine,
				generatedColumn,
				source,
				originalLine,
				originalColumn
			) => {
				if (generatedLine === line + 1 && generatedColumn === column) {
					positions.push([sources[source], originalLine, originalColumn]);
				}
			},
			(index, source) => {
				sources[index] = source;
			},
			() => {}
		);
		expect(positions).toEqual([[expect.stringMatching(/\/main\.css$/), 2, 0]]);
	},
	findBundle(i, options) {
		return [`./${options.output.filename.replace("[name]", "main")}`];
	}
};
