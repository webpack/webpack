"use strict";

/**
 * Checks a loop exit after its actual body becomes two expressions.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} result the checked print
 * @param {import("../../../helpers/fixture").CheckContext} context the original input
 * @returns {{ profiles: number, actualScript: number, actualModule: number, recovered: boolean }} executed goals and writer recovery
 */
module.exports.loopExits = (result, context) => {
	if (!result || Array.isArray(result)) throw new Error("loop print is absent");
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
	const options = {
		mode: /** @type {const} */ ("minify"),
		sourceType: /** @type {const} */ ("module"),
		module: true,
		compress: {},
		mangle: true
	};
	const first = processor.process(context.source, options).code;
	if (
		result.code !== first ||
		processor.process(first, { ...options, mangle: false }).code !== first ||
		!first.includes("b?x():y()")
	) {
		throw new Error("completed loop exit still needs another pass");
	}
	const temporary = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-loop-exit-")
	);
	const native = path.join(
		__dirname,
		"../minify-late-pure-declaration-guards/native.cjs"
	);
	const start = fs.readFileSync(
		path.join(__dirname, "native-start.js"),
		"utf8"
	);
	/** @type {Map<string, string>} */
	const transcripts = new Map();
	let profiles = 0;
	let actualScript = 0;
	let actualModule = 0;
	/**
	 * @param {string} code a complete program
	 * @param {"script" | "module"} goal the actual goal
	 * @returns {string} its exact console output
	 */
	const execute = (code, goal) => {
		const key = goal + "\0" + code;
		const found = transcripts.get(key);
		if (found !== undefined) return found;
		const input = path.join(temporary, transcripts.size + ".mjs");
		fs.writeFileSync(input, start + code);
		const answer = execFileSync(
			process.execPath,
			[native, input, goal, "exports"],
			{
				encoding: "utf8",
				timeout: 5000
			}
		);
		if (answer.length === 0) throw new Error("loop input did not execute");
		transcripts.set(key, answer);
		return answer;
	};
	try {
		for (const file of [
			"late-variable.js",
			"switch-shape.js",
			"labels.js",
			"finally.js",
			"closure.js",
			"authored.js",
			"comments.js",
			"pinned.js",
			"breaks.js",
			"callee-order.js",
			"callee-program.js"
		]) {
			const source = fs.readFileSync(path.join(__dirname, file), "utf8");
			for (const sourceType of /** @type {const} */ (["script", "module"])) {
				const expected = execute(source, sourceType);
				for (const module of [false, true]) {
					const given = {
						...options,
						sourceType,
						module,
						mangle: false,
						format: { comments: /** @type {const} */ ("all") }
					};
					const first = processor.process(source, given).code;
					const next = processor.process(first, given).code;
					const mapped = processor.process(source, {
						...given,
						source: file,
						content: source
					});
					if (
						execute(first, sourceType) !== expected ||
						execute(next, sourceType) !== expected ||
						mapped.code !== first ||
						!mapped.map ||
						!mapped.map.sourcesContent ||
						mapped.map.sourcesContent[0] !== source
					)
						throw new Error(file + " changed as " + sourceType);
					if (
						file === "comments.js" &&
						(!first.includes("kept") ||
							!first.includes("ordinary loop annotation"))
					)
						throw new Error("loop exit lost its retained annotation");
					const anchor =
						file === "callee-program.js" ? '"receiver"' : '"authored receiver"';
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
							throw new Error("retained callee anchor moved");
					}
					profiles++;
					if (sourceType === "script") actualScript++;
					else actualModule++;
				}
			}
		}

		const quoted = fs.readFileSync(path.join(__dirname, "quoted.js"), "utf8");
		const invoke = fs.readFileSync(
			path.join(__dirname, "quoted-invoke.js"),
			"utf8"
		);
		const referenceFirst = fs
			.readFileSync(path.join(__dirname, "quoted-reference-first.js"), "utf8")
			.trim();
		const referenceNext = fs
			.readFileSync(path.join(__dirname, "quoted-reference-next.js"), "utf8")
			.trim();
		const firstOutput = execute(referenceFirst + "\n" + invoke, "module");
		const nextOutput = execute(referenceNext + "\n" + invoke, "module");
		for (const module of [false, true]) {
			const given = { ...options, module, mangle: false };
			const first = processor.process(quoted, given).code;
			const next = processor.process(first, given).code;
			if (
				first !== referenceFirst ||
				next !== referenceNext ||
				execute(first + "\n" + invoke, "module") !== firstOutput ||
				execute(next + "\n" + invoke, "module") !== nextOutput
			) {
				throw new Error(
					"quoted callback changed its existing body or authored message"
				);
			}
			profiles++;
			actualModule++;
		}
		let failed = false;
		try {
			processor.process(context.source, {
				...options,
				mangle: {
					nthIdentifier: {
						/** @returns {string} a name, unless the deliberate failure ends naming */
						get() {
							throw new Error("loop naming failure");
						}
					}
				}
			});
		} catch (error) {
			failed =
				error instanceof Error && error.message === "loop naming failure";
		}
		const source = fs.readFileSync(
			path.join(__dirname, "late-variable.js"),
			"utf8"
		);
		const fresh = new syntax.SourceProcessor()
			.use(syntax.compressionPlugin)
			.use(syntax.manglePlugin)
			.process(source, options).code;
		const recovered =
			failed && processor.process(source, options).code === fresh;
		if (!recovered) throw new Error("loop writer recovery failed");
		return { profiles, actualScript, actualModule, recovered };
	} finally {
		for (const file of fs.readdirSync(temporary)) {
			fs.unlinkSync(path.join(temporary, file));
		}
		fs.rmdirSync(temporary);
	}
};
