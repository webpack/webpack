"use strict";

// Build the generated cycle with a small --stack-size to catch recursion per module.
const path = require("path");
const { Volume, createFsFromVolume } = require("memfs");
const webpack = require("webpack");
const ConcatenatedModule = require("../../../lib/optimize/ConcatenatedModule");

const length = Number(process.argv[2]);
const outputPath = process.argv[3];

/** @type {Record<string, string>} */
const sources = {
	"counter.js": "export default { count: 0 };",
	"index.js": [
		'import counter from "./counter.js";',
		'import first from "./link-0.js";',
		"export default { count: counter.count, first: first() };"
	].join("\n")
};
for (let index = 0; index < length; index++) {
	sources[`link-${index}.js`] = [
		'import counter from "./counter.js";',
		`import next from "./link-${(index + 1) % length}.js";`,
		// Keep a side effect so export analysis reaches the cycle before pruning.
		"counter.count++;",
		`export default function value() { return typeof next === "function" ? ${index} : -1; }`
	].join("\n");
}

const compiler = webpack({
	mode: "production",
	context: __dirname,
	entry: "./index.js",
	output: {
		path: outputPath,
		library: { type: "commonjs2" }
	},
	optimization: { minimize: false, concatenateModules: true }
});
compiler.inputFileSystem = /** @type {import("../../../").InputFileSystem} */ (
	createFsFromVolume(Volume.fromJSON(sources, __dirname))
);
compiler.run((err, stats) => {
	if (err) throw err;
	const { compilation } = /** @type {import("../../../lib/stats/Stats")} */ (
		stats
	);
	/** @type {number[]} */
	const concatenated = [];
	for (const module of compilation.modules) {
		if (module instanceof ConcatenatedModule) {
			concatenated.push(module.modules.length);
		}
	}
	const errors = compilation.errors.map((error) => error.message);
	/** @type {{ count: number, first: number } | undefined} */
	let result;
	if (errors.length === 0) {
		result = require(path.join(outputPath, "main.js")).default;
	}
	compiler.close((closeErr) => {
		if (closeErr) throw closeErr;
		process.stdout.write(JSON.stringify({ errors, concatenated, result }));
	});
});
