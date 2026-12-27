"use strict";

/**
 * Consumes fully owned numeric locals through their native Array join.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result the print, unused here
 * @param {import("../../../helpers/fixture").CheckContext} _context unused fixture input
 * @returns {{ profiles: number, actualScript: number, actualModule: number, recovered: boolean }} the checks that executed
 */
module.exports.literalJoin = (_result, _context) => {
	const fs = require("fs");
	const os = require("os");
	const path = require("path");
	const { execFileSync } = require("child_process");
	const { TraceMap, decodedMappings } = require("@jridgewell/trace-mapping");
	const syntax = require("webpack").javascript.syntax;
	const temporary = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-literal-join-")
	);
	const processor = new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin);
	/** @type {Map<string, string>} */
	const native = new Map();
	let profiles = 0;
	let actualScript = 0;
	let actualModule = 0;
	const targets = ["index.js"];
	/** @type {Record<string, Record<string, {first: string, next: string, renamed: string}>>} */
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
			[path.join(__dirname, "join-native.cjs"), input, goal],
			{ encoding: "utf8", timeout: 5000 }
		);
		if (
			transcript.length === 0 ||
			(goal === "module" &&
				(JSON.parse(transcript).strictProbe !== true ||
					(JSON.parse(transcript).error === null &&
						!Array.isArray(JSON.parse(transcript).namespace))))
		) {
			throw new Error(`literal join input did not execute as ${goal}`);
		}
		native.set(key, transcript);
		return transcript;
	};
	/**
	 * Keeps authored output exact; an uncaught engine error owes its kind.
	 * @param {string} transcript the complete raw native receipt
	 * @returns {string} the observable lines and error kind
	 */
	const owed = (transcript) => {
		const answer = JSON.parse(transcript);
		return JSON.stringify({
			lines: answer.lines,
			error: answer.error === null ? null : answer.error.name
		});
	};
	try {
		for (const file of [
			...targets,
			"authored-error.js",
			"bigint.js",
			"caller.js",
			"canonical-large.js",
			"captured.js",
			"comments.js",
			"directive.js",
			"effects.js",
			"eval.js",
			"fraction-repeated.js",
			"frames.js",
			"holes.js",
			"index-getter.js",
			"join-getter.js",
			"join-replaced.js",
			"large-repeated.js",
			"multiple-args.js",
			"negative.js",
			"object.js",
			"quoted-class.js",
			"quoted-sibling.js",
			"roles.js",
			"separator.js",
			"small-late.js",
			"spread.js",
			"string.js",
			"template.js"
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
							compress: file === "frames.js" ? { keepFnames: true } : {},
							mangle:
								mangle && file === "frames.js" ? { keepFnames: true } : mangle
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
						const quoted = quotedBaseline[file]
							? quotedBaseline[file][[sourceType, module, mangle].join(":")]
							: null;
						if (
							owed(execute(first, sourceType)) !==
								owed(quoted ? execute(quoted.first, sourceType) : expected) ||
							owed(execute(next, sourceType)) !==
								owed(quoted ? execute(quoted.next, sourceType) : expected) ||
							owed(execute(renamed, sourceType)) !==
								owed(quoted ? execute(quoted.renamed, sourceType) : expected)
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
			path.join(__dirname, "small-late.js"),
			"utf8"
		);
		for (const sourceType of /** @type {const} */ (["script", "module"])) {
			const expected = execute(source, sourceType);
			for (const options of [
				{ compress: false },
				{ compress: { inline: false } },
				{ compress: { evaluate: false } },
				{ compress: { sideEffects: false } },
				{ compress: { unused: false } },
				{ compress: { reduce_vars: false } },
				{ compress: { topRetain: ["values"] }, mangle: false },
				{ compress: { defaults: false } },
				{ compress: { expression: true } },
				{ compress: { pristineGlobals: false } },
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
				if (owed(execute(printed, sourceType)) !== owed(expected))
					throw new Error("literal join option changed behavior");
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
			throw new Error("literal join processor reuse changed output");
		let failed = false;
		try {
			processor.process(source, {
				...options,
				mangle: {
					nthIdentifier: {
						/** @returns {string} a name, unless this deliberate failure ends naming */
						get() {
							throw new Error("literal join naming failure");
						}
					}
				}
			});
		} catch (error) {
			failed =
				error instanceof Error &&
				error.message === "literal join naming failure";
		}
		const fresh = new syntax.SourceProcessor()
			.use(syntax.compressionPlugin)
			.use(syntax.manglePlugin)
			.process(source, options).code;
		const recovered =
			failed && processor.process(source, options).code === fresh;
		if (!recovered)
			throw new Error("literal join naming recovery changed output");
		return { profiles, actualScript, actualModule, recovered };
	} finally {
		for (const file of fs.readdirSync(temporary)) {
			fs.unlinkSync(path.join(temporary, file));
		}
		fs.rmdirSync(temporary);
	}
};
