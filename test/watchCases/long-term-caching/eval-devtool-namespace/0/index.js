const fs = require("fs");
const shared = require("./shared");
const step = require("./step");

it("should use the current namespace for an unchanged module after rebuilding", () => {
	expect(shared).toBe(42);
	expect(step).toBe(Number(WATCH_STEP));
	const options = COMPILER.compilers[CONFIG_INDEX].options;
	const namespace = options.output.devtoolNamespace.replace(
		"[fullhash]",
		STATS_JSON.children[CONFIG_INDEX].hash
	);
	const bundle = fs.readFileSync(__filename, "utf8");
	/** @type {string[]} */
	const sources = [];
	const pattern =
		options.devtool === "eval"
			? /sourceURL=(webpack:\/\/[^\\\n"]+)/g
			: /sourceMappingURL=data:application\/json;charset=utf-8;base64,([A-Za-z0-9+/=]+)/g;
	let match;
	while ((match = pattern.exec(bundle))) {
		if (options.devtool === "eval") {
			sources.push(match[1]);
		} else {
			const map = /** @type {import("webpack-sources").RawSourceMap} */ (
				JSON.parse(Buffer.from(match[1], "base64").toString("utf8"))
			);
			sources.push(...map.sources);
		}
	}
	expect(sources.map((source) => source.split("?")[0])).toContain(
		`webpack://${namespace}/./shared.js`
	);
});
