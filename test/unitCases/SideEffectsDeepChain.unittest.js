"use strict";

require("../helpers/warmup-webpack");

const { createFsFromVolume, Volume } = require("memfs");
const webpack = require("../..");

/** @import { InputFileSystem, OutputFileSystem, Stats } from "../../" */

// Deeper than V8's default stack allows one call per module: optimizing the
// incoming connections of side-effect-free modules used to recurse along the
// chain and overflow.
const N = 10000;

/**
 * Each module reads the next one's export in a function, so it has no side
 * effects. The entry imports the chain's end first: it is optimized first, so
 * each module waits for the one importing it.
 * @returns {Volume} the chain
 */
const createChain = () => {
	/** @type {Record<string, string>} */
	const files = {
		"/src/index.js": `import { value as last } from "./mod-${N}.js";\nimport { value } from "./mod-0.js";\nconsole.log(last, value());\n`,
		[`/src/mod-${N}.js`]: `export const value = ${N};\n`
	};
	for (let i = 0; i < N; i++) {
		const next = `./mod-${i + 1}.js`;
		files[`/src/mod-${i}.js`] =
			`import { value as next } from "${next}";\nexport const value = () => next;\n`;
	}
	return Volume.fromJSON(files);
};

describe("SideEffectsFlagPlugin", () => {
	it("should optimize a deep chain of side-effect-free imports without overflowing the stack", (done) => {
		const compiler = webpack({
			context: "/src",
			entry: "./index.js",
			mode: "production",
			optimization: { minimize: false, concatenateModules: false },
			output: { path: "/dist" }
		});
		compiler.inputFileSystem = /** @type {InputFileSystem} */ (
			createFsFromVolume(createChain())
		);
		compiler.outputFileSystem = /** @type {OutputFileSystem} */ (
			createFsFromVolume(new Volume())
		);
		compiler.run((err, stats) => {
			if (err) return done(err);
			const { errors } = /** @type {Stats} */ (stats).toJson({
				all: false,
				errors: true
			});
			compiler.close((closeErr) => {
				if (closeErr) return done(closeErr);
				expect(errors).toEqual([]);
				done();
			});
		});
	}, 60000);
});
