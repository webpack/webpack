"use strict";

/**
 * Checks recovery after ordinary processing and a failed naming run.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result the print, unused here
 * @param {import("../../../helpers/fixture").CheckContext} context the fixture input
 * @returns {{ normal: boolean, failed: boolean, recovered: boolean }} whether each reuse matched a fresh processor
 */
module.exports.reuse = (_result, context) => {
	const syntax = require("webpack").javascript.syntax;
	const options = {
		mode: /** @type {"minify"} */ ("minify"),
		sourceType: /** @type {"module"} */ ("module"),
		module: true,
		compress: {},
		mangle: true
	};
	const processor = new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin);
	const expected = new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin)
		.process(context.source, options).code;
	processor.process(context.source, {
		...options,
		compress: false,
		mangle: false
	});
	const normal = processor.process(context.source, options).code === expected;
	let failed = false;
	try {
		processor.process(context.source, {
			...options,
			mangle: {
				nthIdentifier: {
					/** @returns {string} a name, unless this deliberate failure ends naming */
					get() {
						throw new Error("deliberate naming failure");
					}
				}
			}
		});
	} catch (error) {
		failed =
			error instanceof Error && error.message === "deliberate naming failure";
	}
	const recovered =
		processor.process(context.source, options).code === expected;
	if (!normal || !failed || !recovered)
		throw new Error("processor reuse changed the result");
	return { normal, failed, recovered };
};

/**
 * Keeps actual reads, writes, shared shorthand edges and function frames across
 * source goals, module hints, empty declarations and failed naming recovery.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result the print, unused here
 * @param {import("../../../helpers/fixture").CheckContext} context the fixture input
 * @returns {{ profiles: number, actualScript: number, actualModule: number, recovered: boolean }} the native checks that ran
 */
module.exports.actualReferences = (_result, context) => {
	const fs = require("fs");
	const os = require("os");
	const path = require("path");
	const { execFileSync } = require("child_process");
	const syntax = require("webpack").javascript.syntax;
	const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "webpack-unused-"));
	const processor = new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin);
	/** @type {Map<string, string>} */
	const native = new Map();
	let profiles = 0;
	let actualScript = 0;
	let actualModule = 0;
	try {
		for (const file of [
			"actual-edges.js",
			"repeated.js",
			"obsolete-writes.js",
			"obsolete-script-global.js",
			"obsolete-eval.js",
			"../one-pass-picked-value-beside-accessor/index.js",
			"directive.js",
			"frame-closures.js",
			"empty-signatures.js",
			"empty-owners.js",
			"empty-comments.js",
			"empty-eval.js",
			"empty-exports.js",
			"../one-pass-function-length/index.js",
			"../one-pass-module-shorthand-a-dropped-call-keys/index.js",
			"../one-pass-unread-argument-sequence/index.js",
			"../one-pass-unread-call-of-an-empty-function-with-an-object/index.js"
		]) {
			const source = fs.readFileSync(path.join(__dirname, file), "utf8");
			for (const sourceType of /** @type {const} */ (["script", "module"])) {
				if (file === "obsolete-script-global.js" && sourceType === "module")
					continue;
				const exports =
					file === "empty-exports.js" || file.includes("module-shorthand");
				if (exports && sourceType === "script") continue;
				/**
				 * Runs real script code or a physical native module on this host.
				 * @param {string} code a fixture or its printed output
				 * @returns {string} its console output
				 */
				const execute = (code) => {
					const key = `${sourceType}\0${code}`;
					const found = native.get(key);
					if (found !== undefined) return found;
					const input = path.join(temporary, `${native.size}.mjs`);
					fs.writeFileSync(input, code);
					const transcript = execFileSync(
						process.execPath,
						[
							path.join(__dirname, "native.cjs"),
							input,
							sourceType,
							exports ? "exports" : ""
						],
						{ encoding: "utf8", timeout: 5000 }
					);
					if (transcript.length === 0) {
						throw new Error(`${file} did not execute as ${sourceType}`);
					}
					native.set(key, transcript);
					return transcript;
				};
				const expected = execute(source);
				for (const module of [false, true]) {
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
						) {
							throw new Error(`${file} changed as ${sourceType}`);
						}
						profiles++;
						if (sourceType === "script") actualScript++;
						else actualModule++;
					}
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
		let failed = false;
		try {
			processor.process(context.source, {
				...options,
				mangle: {
					nthIdentifier: {
						/** @returns {string} a name, unless this intentional failure ends naming */
						get() {
							throw new Error("actual-reference naming failure");
						}
					}
				}
			});
		} catch (error) {
			failed =
				error instanceof Error &&
				error.message === "actual-reference naming failure";
		}
		const fresh = new syntax.SourceProcessor()
			.use(syntax.compressionPlugin)
			.use(syntax.manglePlugin)
			.process(context.source, options).code;
		const recovered =
			failed && processor.process(context.source, options).code === fresh;
		if (!recovered) throw new Error("actual-reference recovery changed output");
		return { profiles, actualScript, actualModule, recovered };
	} finally {
		fs.rmSync(temporary, { recursive: true, force: true });
	}
};

/**
 * Preserves adjacent calls, effects and frames across actual source goals.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result the print, unused here
 * @param {import("../../../helpers/fixture").CheckContext} context the fixture input
 * @returns {{ profiles: number, actualScript: number, actualModule: number, recovered: boolean }} the checks that executed
 */
module.exports.adjacentMotion = (_result, context) => {
	const fs = require("fs");
	const os = require("os");
	const path = require("path");
	const { execFileSync } = require("child_process");
	const { TraceMap, decodedMappings } = require("@jridgewell/trace-mapping");
	const syntax = require("webpack").javascript.syntax;
	const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "webpack-motion-"));
	const processor = new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin);
	const setup = fs.readFileSync(
		path.join(__dirname, "motion-setup.js"),
		"utf8"
	);
	/** @type {Map<string, string>} */
	const native = new Map();
	let profiles = 0;
	let actualScript = 0;
	let actualModule = 0;
	const targets = [
		"../javascript-minifier-printing-a-syntax-tree-should-compress-in-the-one-pass-69/index.js",
		"../javascript-minifier-printing-a-syntax-tree-should-print-what-runs-the-same-for-5/index.js",
		"../one-pass-switch-known-past-empty-function-tests/index.js"
	];
	/**
	 * Runs a written source or its print under its requested native goal.
	 * @param {string} code the source or print
	 * @param {"script" | "module"} goal the actual source goal
	 * @returns {string} its exact console output
	 */
	const execute = (code, goal) => {
		const key = `${goal}\0${code}`;
		const found = native.get(key);
		if (found !== undefined) return found;
		const input = path.join(temporary, `${native.size}.mjs`);
		fs.writeFileSync(input, `${setup}\n${code}`);
		const transcript = execFileSync(
			process.execPath,
			[path.join(__dirname, "native.cjs"), input, goal, "exports"],
			{ encoding: "utf8", timeout: 5000 }
		);
		if (
			transcript.length === 0 ||
			(goal === "module" && !transcript.endsWith("[]\n"))
		) {
			throw new Error(`motion input did not execute as ${goal}`);
		}
		native.set(key, transcript);
		return transcript;
	};
	try {
		for (const file of [
			...targets,
			"motion-values.js",
			"motion-effects.js",
			"motion-frames.js",
			"motion-comments.js",
			"motion-signatures.js"
		]) {
			const source = fs.readFileSync(path.join(__dirname, file), "utf8");
			for (const sourceType of /** @type {const} */ (["script", "module"])) {
				const expected = execute(source, sourceType);
				for (const module of [false, true]) {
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
						const renamed = processor.process(first, {
							...options,
							compress: false
						}).code;
						if (
							execute(first, sourceType) !== expected ||
							execute(next, sourceType) !== expected ||
							execute(renamed, sourceType) !== expected
						) {
							throw new Error(`${file} changed behavior as ${sourceType}`);
						}
						if (
							targets.includes(file) &&
							sourceType === "module" &&
							module &&
							mangle &&
							first !== next
						) {
							throw new Error(`${file} still needs a compression pass`);
						}
						const mapped = processor.process(source, {
							...options,
							source: file,
							content: source
						});
						if (
							mapped.code !== first ||
							!mapped.map ||
							!mapped.map.sourcesContent ||
							mapped.map.sourcesContent[0] !== source
						) {
							throw new Error(`${file} changed its mapped print`);
						}
						const generated = mapped.code.split("\n");
						const original = source.split("\n");
						const trace = new TraceMap(mapped.map);
						for (const [line, segments] of decodedMappings(trace).entries()) {
							for (const segment of segments) {
								if (
									line >= generated.length ||
									segment[0] < 0 ||
									segment[0] > generated[line].length
								) {
									throw new Error(
										`${file} has an out-of-bounds generated mapping`
									);
								}
								if (segment.length === 1) continue;
								const [, sourceIndex, sourceLine, sourceColumn] = segment;
								if (
									sourceIndex < 0 ||
									sourceIndex >= trace.sources.length ||
									sourceLine < 0 ||
									sourceLine >= original.length ||
									sourceColumn < 0 ||
									sourceColumn > original[sourceLine].length
								) {
									throw new Error(
										`${file} has an out-of-bounds original mapping`
									);
								}
							}
						}
						profiles++;
						if (sourceType === "script") actualScript++;
						else actualModule++;
					}
				}
			}
		}
		const source = fs.readFileSync(
			path.join(__dirname, "motion-values.js"),
			"utf8"
		);
		for (const sourceType of /** @type {const} */ (["script", "module"])) {
			const expected = execute(source, sourceType);
			for (const options of [
				{ compress: false },
				{ compress: { inline: false } },
				{ compress: { unused: false } },
				{ compress: { sideEffects: false } },
				{ compress: { reduce_vars: false } },
				{ compress: { defaults: false } },
				{ format: { comments: /** @type {const} */ ("all") } },
				{ mode: /** @type {const} */ ("beautify") }
			]) {
				const printed = processor.process(source, {
					mode: "minify",
					sourceType,
					module: sourceType === "module",
					mangle: true,
					...options
				}).code;
				if (execute(printed, sourceType) !== expected)
					throw new Error("motion option changed behavior");
				profiles++;
				if (sourceType === "script") actualScript++;
				else actualModule++;
			}
		}
		const options = {
			mode: /** @type {const} */ ("minify"),
			sourceType: /** @type {const} */ ("module"),
			module: true,
			compress: {},
			mangle: true
		};
		processor.process(source, { ...options, compress: false });
		const expected = new syntax.SourceProcessor()
			.use(syntax.compressionPlugin)
			.use(syntax.manglePlugin)
			.process(source, options).code;
		if (processor.process(source, options).code !== expected)
			throw new Error("motion processor reuse changed output");
		let failed = false;
		try {
			processor.process(context.source, {
				...options,
				mangle: {
					nthIdentifier: {
						/** @returns {string} a name, unless this deliberate failure ends naming */
						get() {
							throw new Error("motion naming failure");
						}
					}
				}
			});
		} catch (error) {
			failed =
				error instanceof Error && error.message === "motion naming failure";
		}
		const fresh = new syntax.SourceProcessor()
			.use(syntax.compressionPlugin)
			.use(syntax.manglePlugin)
			.process(context.source, options).code;
		const recovered =
			failed && processor.process(context.source, options).code === fresh;
		if (!recovered) throw new Error("motion naming recovery changed output");
		return { profiles, actualScript, actualModule, recovered };
	} finally {
		for (const file of fs.readdirSync(temporary)) {
			fs.unlinkSync(path.join(temporary, file));
		}
		fs.rmdirSync(temporary);
	}
};
