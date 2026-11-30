"use strict";

const { RawSource } = require("webpack-sources");
const { Generator, Parser, util } = require("../../../../");
const createLazyMakeTest = require("../_helpers/createLazyMakeTest");

/** @import { Compiler, ParserState, sources } from "../../../../" */
/** @import { PreparsedAst } from "../../../../lib/module/Parser.js" */

const TYPES = new Set(["asset"]);

class CustomFileParser extends Parser {
	/**
	 * @param {string | Buffer | PreparsedAst} source input source
	 * @param {ParserState} state state
	 * @returns {ParserState} state
	 */
	parse(source, state) {
		return state;
	}
}

class CustomFileGenerator extends Generator {
	getTypes() {
		return TYPES;
	}

	/** @type {Generator["getSize"]} */
	getSize() {
		return 0;
	}

	/** @type {Generator["generate"]} */
	generate(module, { getData }) {
		const content = /** @type {sources.Source} */ (
			module.originalSource()
		).buffer();
		const data = /** @type {NonNullable<typeof getData>} */ (getData)();
		data.set("filename", "file.txt");
		data.set(
			"fullContentHash",
			util.createHash("xxhash64").update(content).digest("hex")
		);
		return new RawSource(content);
	}
}

/**
 * @param {Compiler} compiler the compiler
 */
const customFilePlugin = (compiler) => {
	compiler.hooks.compilation.tap(
		"CustomFilePlugin",
		(compilation, { normalModuleFactory }) => {
			normalModuleFactory.hooks.createParser
				.for("custom/file")
				.tap("CustomFilePlugin", () => new CustomFileParser());
			normalModuleFactory.hooks.createGenerator
				.for("custom/file")
				.tap("CustomFilePlugin", () => new CustomFileGenerator());
		}
	);
};

/** @type {import("../../../../").Configuration} */
const base = {
	module: {
		rules: [{ test: /\.custom$/, type: "custom/file" }]
	},
	plugins: [customFilePlugin]
};

module.exports = createLazyMakeTest(
	["lib/index.js", "lib/b.js", "lib/dep-a.js", "lib/dep-pure.js"],
	[
		{
			...base,
			name: "development",
			mode: "development",
			devtool: false
		},
		{
			...base,
			name: "production",
			mode: "production",
			optimization: {
				concatenateModules: false,
				minimize: false
			}
		}
	]
);
