"use strict";

/**
 * Checks late unread calls without moving their frames or rewriting values.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result unused print
 * @param {import("../../../helpers/fixture").CheckContext} context the fixture input
 * @returns {{ profiles: number, actualScript: number, actualModule: number, recovered: boolean }} native execution and writer recovery
 */
module.exports.actualCalls = (_result, context) => {
	const fs = require("fs");
	const os = require("os");
	const path = require("path");
	const { execFileSync } = require("child_process");
	const {
		TraceMap,
		originalPositionFor
	} = require("@jridgewell/trace-mapping");
	const syntax = require("webpack").javascript.syntax;
	const processor = new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin);
	const temporary = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-unread-not-")
	);
	const native = path.join(
		__dirname,
		"../minify-late-pure-declaration-guards/native.cjs"
	);
	/** @type {Map<string, string>} */
	const transcripts = new Map();
	let profiles = 0;
	let actualScript = 0;
	let actualModule = 0;
	/**
	 * Executes a complete source and its unminified opaque continuation.
	 * @param {string} code the source or printed code
	 * @param {"script" | "module"} goal the actual source goal
	 * @param {string} invoke the opaque continuation
	 * @returns {string} the exact console output, including authored errors
	 */
	const execute = (code, goal, invoke) => {
		const text = code + "\n" + invoke;
		const key = goal + "\0" + text;
		const found = transcripts.get(key);
		if (found !== undefined) return found;
		const input = path.join(temporary, transcripts.size + ".mjs");
		fs.writeFileSync(input, text);
		const answer = execFileSync(process.execPath, [native, input, goal], {
			encoding: "utf8",
			timeout: 5000
		});
		if (answer.length === 0)
			throw new Error("unread call input did not execute");
		transcripts.set(key, answer);
		return answer;
	};
	try {
		for (const file of [
			"index.js",
			"../one-pass-empty-rest-read/index.js",
			"callback-errors.js",
			"placements.js",
			"frames.js",
			"statements.js",
			"comments.js",
			"derived.js",
			"receiver.js"
		]) {
			const source =
				file === "index.js"
					? context.source
					: fs.readFileSync(path.join(__dirname, file), "utf8");
			const continuation = path.join(
				__dirname,
				file.replace(/\.js$/, "-invoke.js")
			);
			const invoke = fs.existsSync(continuation)
				? fs.readFileSync(continuation, "utf8")
				: "";
			const moduleOnly = file === "index.js" || file === "callback-errors.js";
			for (const sourceType of /** @type {const} */ (["script", "module"])) {
				if (moduleOnly && sourceType === "script") continue;
				const expected = execute(source, sourceType, invoke);
				for (const module of [false, true]) {
					const options = {
						mode: /** @type {const} */ ("minify"),
						sourceType,
						module,
						compress: {},
						mangle: false
					};
					const first = processor.process(source, options).code;
					const next = processor.process(first, options).code;
					const mapped = processor.process(source, {
						...options,
						source: file,
						content: source
					});
					if (
						first !== next ||
						execute(first, sourceType, invoke) !== expected ||
						execute(next, sourceType, invoke) !== expected ||
						mapped.code !== first ||
						!mapped.map ||
						!mapped.map.sourcesContent ||
						mapped.map.sourcesContent[0] !== source
					)
						throw new Error(file + " changed as " + sourceType);
					const anchor = '"after"';
					const generated = first.indexOf(anchor);
					const original = source.indexOf(anchor);
					if (generated >= 0 && original >= 0) {
						const before = first.slice(0, generated).split("\n");
						const position = originalPositionFor(new TraceMap(mapped.map), {
							line: before.length,
							column: before[before.length - 1].length
						});
						const wanted = source.slice(0, original).split("\n");
						if (
							position.line !== wanted.length ||
							position.column !== wanted[wanted.length - 1].length
						)
							throw new Error(file + " moved its retained map anchor");
					}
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
		const rest = fs.readFileSync(
			path.join(__dirname, "../one-pass-empty-rest-read/index.js"),
			"utf8"
		);
		processor.process(rest, options);
		let failed = false;
		try {
			processor.process(rest, {
				...options,
				mangle: {
					nthIdentifier: {
						/** @returns {string} a name, unless this deliberate failure ends naming */
						get() {
							throw new Error("unread call naming failure");
						}
					}
				}
			});
		} catch (error) {
			failed =
				error instanceof Error &&
				error.message === "unread call naming failure";
		}
		const source = fs.readFileSync(
			path.join(__dirname, "placements.js"),
			"utf8"
		);
		const fresh = new syntax.SourceProcessor()
			.use(syntax.compressionPlugin)
			.use(syntax.manglePlugin)
			.process(source, options).code;
		const recovered =
			failed && processor.process(source, options).code === fresh;
		if (!recovered) throw new Error("unread call recovery changed the result");
		return { profiles, actualScript, actualModule, recovered };
	} finally {
		for (const file of fs.readdirSync(temporary)) {
			fs.unlinkSync(path.join(temporary, file));
		}
		fs.rmdirSync(temporary);
	}
};
