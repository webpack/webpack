"use strict";

/**
 * Preserves complete empty-call groups within a private Module Program.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result the print, unused here
 * @param {import("../../../helpers/fixture").CheckContext} _context unused fixture input
 * @returns {{ profiles: number, actualScript: number, actualModule: number, recovered: boolean }} the checks that executed
 */
module.exports.emptyGroups = (_result, _context) => {
	const fs = require("fs");
	const os = require("os");
	const path = require("path");
	const { execFileSync } = require("child_process");
	const { TraceMap, decodedMappings } = require("@jridgewell/trace-mapping");
	const syntax = require("webpack").javascript.syntax;
	const temporary = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-empty-group-")
	);
	const processor = new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin);
	/** @type {Map<string, string>} */
	const native = new Map();
	let profiles = 0;
	let actualScript = 0;
	let actualModule = 0;
	const targets = ["index.js", "dead-var.js"];
	/** @type {Record<string, {first: string, next: string, renamed: string}>} */
	const quotedBaseline = JSON.parse(
		fs.readFileSync(path.join(__dirname, "quoted-baseline.json"), "utf8")
	);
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
		fs.writeFileSync(input, code);
		const transcript = execFileSync(
			process.execPath,
			[path.join(__dirname, "empty-native.cjs"), input, goal],
			{ encoding: "utf8", timeout: 5000 }
		);
		if (
			transcript.length === 0 ||
			(goal === "module" && JSON.parse(transcript).strictProbe !== true)
		) {
			throw new Error(`empty group input did not execute as ${goal}`);
		}
		native.set(key, transcript);
		return transcript;
	};
	try {
		for (const file of [
			...targets,
			"effects.js",
			"coverage.js",
			"scopes.js",
			"params.js",
			"mutations.js",
			"comments.js",
			"directive.js",
			"quoted.js",
			"coexist.js",
			"private-escape.js",
			"private-literal.js",
			"private-diagnostic.js",
			"private-reflection.js",
			"private-computed.js",
			"private-class.js",
			"private-eval.js"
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
							compress: file === "coverage.js" ? { keepFnames: true } : {},
							mangle:
								mangle && file === "coverage.js" ? { keepFnames: true } : mangle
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
						// The existing print pipeline changes this caught diagnostic. Keep
						// every phase equal to its written pre-change reference, without
						// normalizing the authored console text.
						const quoted =
							file === "quoted.js"
								? quotedBaseline[[sourceType, module, mangle].join(":")]
								: null;
						if (
							execute(first, sourceType) !==
								(quoted ? execute(quoted.first, sourceType) : expected) ||
							execute(next, sourceType) !==
								(quoted ? execute(quoted.next, sourceType) : expected) ||
							execute(renamed, sourceType) !==
								(quoted ? execute(quoted.renamed, sourceType) : expected)
						) {
							throw new Error(`${file} changed behavior as ${sourceType}`);
						}
						if (
							targets.includes(file) &&
							sourceType === "module" &&
							module &&
							mangle &&
							(file === "dead-var.js"
								? next.length > first.length
								: first !== next)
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
		for (const [file, sourceType] of /** @type {const} */ ([
			["with.js", "script"],
			["exports.js", "module"]
		])) {
			const source = fs.readFileSync(path.join(__dirname, file), "utf8");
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
						throw new Error(file + " changed its goal-specific behavior");
					}
					profiles++;
					if (sourceType === "script") actualScript++;
					else actualModule++;
				}
			}
		}
		const source = fs.readFileSync(path.join(__dirname, "effects.js"), "utf8");
		for (const sourceType of /** @type {const} */ (["script", "module"])) {
			const expected = execute(source, sourceType);
			for (const options of [
				{ compress: false },
				{ compress: { inline: false } },
				{ compress: { evaluate: false } },
				{ compress: { sideEffects: false } },
				{ compress: { unused: false } },
				{ compress: { reduce_vars: false } },
				{ compress: { topRetain: ["complete"] }, mangle: false },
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
					throw new Error("empty group option changed behavior");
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
			throw new Error("empty group processor reuse changed output");
		let failed = false;
		try {
			processor.process(source, {
				...options,
				mangle: {
					nthIdentifier: {
						/** @returns {string} a name, unless this deliberate failure ends naming */
						get() {
							throw new Error("empty group naming failure");
						}
					}
				}
			});
		} catch (error) {
			failed =
				error instanceof Error &&
				error.message === "empty group naming failure";
		}
		const fresh = new syntax.SourceProcessor()
			.use(syntax.compressionPlugin)
			.use(syntax.manglePlugin)
			.process(source, options).code;
		const recovered =
			failed && processor.process(source, options).code === fresh;
		if (!recovered)
			throw new Error("empty group naming recovery changed output");
		return { profiles, actualScript, actualModule, recovered };
	} finally {
		for (const file of fs.readdirSync(temporary)) {
			fs.unlinkSync(path.join(temporary, file));
		}
		fs.rmdirSync(temporary);
	}
};
