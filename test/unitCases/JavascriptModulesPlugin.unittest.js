"use strict";

require("../helpers/warmup-webpack");

const { createFsFromVolume, Volume } = require("memfs");
const webpack = require("../..");

/** @import { InputFileSystem, OutputFileSystem, Stats } from "../../" */

// The config cases refuse a runtime that does not parse, so it is built here.
class UnparsableRuntimeModule extends webpack.RuntimeModule {
	constructor() {
		super("unparsable");
	}

	/**
	 * @returns {string} runtime code
	 */
	generate() {
		return ")";
	}
}

describe("JavascriptModulesPlugin", () => {
	it("should wrap an entry declaring a global beside a runtime it cannot parse", (done) => {
		const compiler = webpack({
			context: "/src",
			entry: "./index.js",
			mode: "none",
			output: { path: "/dist" }
		});
		compiler.hooks.compilation.tap("Test", (compilation) => {
			compilation.hooks.additionalTreeRuntimeRequirements.tap(
				"Test",
				(chunk) => {
					compilation.addRuntimeModule(chunk, new UnparsableRuntimeModule());
				}
			);
		});
		const output = new Volume();
		compiler.inputFileSystem = /** @type {InputFileSystem} */ (
			createFsFromVolume(
				Volume.fromJSON({ "/src/index.js": "const Promise = 1;\n" })
			)
		);
		compiler.outputFileSystem = /** @type {OutputFileSystem} */ (
			createFsFromVolume(output)
		);
		compiler.run((err, stats) => {
			if (err) return done(err);
			try {
				expect(/** @type {Stats} */ (stats).hasErrors()).toBe(false);
				expect(output.readFileSync("/dist/main.js", "utf8")).toContain(
					"in an IIFE because the runtime can't be analyzed"
				);
			} catch (assertion) {
				return done(assertion);
			}
			compiler.close(done);
		});
	});
});
