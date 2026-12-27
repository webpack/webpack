"use strict";

/**
 * Runs optional-call comparisons and their physical operands under both goals,
 * independently of module hints, including effects, comments and failed reuse.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result unused print
 * @param {import("../../../helpers/fixture").CheckContext} _context unused input
 * @returns {{ profiles: number, actualScript: number, actualModule: number, recovered: boolean }} native profiles and recovery proof
 */
module.exports.comparisons = (_result, _context) => {
	const fs = require("fs");
	const os = require("os");
	const path = require("path");
	const { execFileSync } = require("child_process");
	const syntax = require("webpack").javascript.syntax;
	const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "webpack-void-"));
	const native = path.join(
		__dirname,
		"../minify-late-pure-declaration-guards/native.cjs"
	);
	const processor = new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin);
	/** @type {Map<string, string>} */
	const transcripts = new Map();
	let profiles = 0;
	let actualScript = 0;
	let actualModule = 0;
	try {
		for (const file of [
			"index.js",
			"equalities.js",
			"effects.js",
			"comments.js",
			"contexts.js"
		]) {
			const source = fs.readFileSync(path.join(__dirname, file), "utf8");
			for (const sourceType of /** @type {const} */ (["script", "module"])) {
				/**
				 * Executes a fresh real script or physical native module on this host.
				 * @param {string} code source or its printed output
				 * @returns {string} its exact console transcript
				 */
				const execute = (code) => {
					const key = sourceType + "\0" + code;
					const found = transcripts.get(key);
					if (found !== undefined) return found;
					const input = path.join(temporary, transcripts.size + ".mjs");
					fs.writeFileSync(input, code);
					const transcript = execFileSync(
						process.execPath,
						[native, input, sourceType],
						{ encoding: "utf8", timeout: 5000 }
					);
					if (transcript.length === 0)
						throw new Error(file + " did not execute as " + sourceType);
					transcripts.set(key, transcript);
					return transcript;
				};
				const expected = execute(source);
				for (const module of [false, true])
					for (const mangle of [false, true]) {
						const options = {
							mode: /** @type {const} */ ("minify"),
							sourceType,
							module,
							compress: {},
							mangle
						};
						const first = processor.process(source, options).code;
						const next = processor.process(first, {
							...options,
							mangle: false
						}).code;
						const mapped = processor.process(source, {
							...options,
							source: file,
							content: source
						});
						if (
							execute(first) !== expected ||
							execute(next) !== expected ||
							mapped.code !== first ||
							!mapped.map ||
							!mapped.map.sourcesContent ||
							mapped.map.sourcesContent[0] !== source
						)
							throw new Error(file + " changed as " + sourceType);
						profiles++;
						if (sourceType === "script") actualScript++;
						else actualModule++;
					}
			}
		}
		const options = {
			mode: /** @type {const} */ ("minify"),
			sourceType: /** @type {const} */ ("module"),
			module: true,
			compress: {},
			mangle: true
		};
		const source = fs.readFileSync(path.join(__dirname, "effects.js"), "utf8");
		let failed = false;
		try {
			processor.process(source, {
				...options,
				mangle: {
					nthIdentifier: {
						/** @returns {string} a name, unless this deliberate failure ends naming */
						get() {
							throw new Error("void-comparison naming failure");
						}
					}
				}
			});
		} catch (error) {
			failed =
				error instanceof Error &&
				error.message === "void-comparison naming failure";
		}
		const fresh = new syntax.SourceProcessor()
			.use(syntax.compressionPlugin)
			.use(syntax.manglePlugin)
			.process(source, options).code;
		const recovered =
			failed && processor.process(source, options).code === fresh;
		if (!recovered) throw new Error("void-comparison recovery changed output");
		return { profiles, actualScript, actualModule, recovered };
	} finally {
		fs.rmSync(temporary, { recursive: true, force: true });
	}
};
