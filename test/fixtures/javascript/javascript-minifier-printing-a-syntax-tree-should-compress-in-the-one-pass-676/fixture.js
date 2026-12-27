"use strict";
/**
 * Trims primitive arguments after a constructor callee becomes literal.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result unused print
 * @param {import("../../../helpers/fixture").CheckContext} _context unused context
 * @returns {{profiles:number, actualScript:number, actualModule:number, recovered:boolean}} executed checks
 */
module.exports.literalNew = (_result, _context) => {
	const fs = require("fs"),
		path = require("path"),
		os = require("os"),
		cp = require("child_process");
	const syntax = require("webpack").javascript.syntax;
	const { TraceMap, decodedMappings } = require("@jridgewell/trace-mapping");
	const read = (/** @type {string} */ file) =>
		fs.readFileSync(path.join(__dirname, file), "utf8");
	const baseline = require("./diagnostic-baseline.json")[
		process.versions.bun === undefined ? "node" : "bun"
	];
	const temporary = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-literal-new-")
	);
	const processor = new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin);
	/** @type {Map<string,string>} */ const executions = new Map();
	let profiles = 0,
		actualScript = 0,
		actualModule = 0;
	/** @param {string} code code to run @param {"script"|"module"} goal actual goal @returns {string} exact transcript */
	const execute = (code, goal) => {
		const key = goal + "\0" + code,
			found = executions.get(key);
		if (found !== undefined) return found;
		const file = path.join(temporary, executions.size + ".mjs");
		fs.writeFileSync(file, read("setup.js") + "\n" + code);
		const transcript = cp.execFileSync(
			process.execPath,
			[
				path.join(
					__dirname,
					"../one-pass-minify-of-unread-values-should-drop-a-class-whose-static-blocks-run-9/native.cjs"
				),
				file,
				goal
			],
			{ encoding: "utf8", timeout: 5000 }
		);
		if (goal === "module" && JSON.parse(transcript).strictProbe !== true)
			throw Error("literal new did not execute as Module");
		executions.set(key, transcript);
		return transcript;
	};
	try {
		for (const file of [
			"index.js",
			"function-item.js",
			"callee-effect.js",
			"regexp.js",
			"isolated.js",
			"before.js",
			"after.js",
			"string.js",
			"null.js",
			"boolean.js",
			"effect.js",
			"spread.js",
			"quoted.js",
			"caught.js",
			"comments.js",
			"private.js",
			"directive.js"
		]) {
			for (const goal of /** @type {const} */ (["script", "module"]))
				for (const module of [false, true])
					for (const mangle of [false, true]) {
						const source = read(file),
							options = {
								mode: /** @type {const} */ ("minify"),
								sourceType: goal,
								module,
								compress: {},
								mangle
							};
						const first = processor.process(source, options).code,
							next = processor.process(first, {
								...options,
								mangle: false
							}).code;
						const plain = processor.process(first, {
								...options,
								compress: false,
								mangle: false
							}).code,
							renamed = processor.process(first, {
								...options,
								compress: false
							}).code;
						const transcripts = {
							source: execute(source, goal),
							first: execute(first, goal),
							next: execute(next, goal),
							renamed: execute(renamed, goal)
						};
						if (file === "quoted.js" || file === "caught.js") {
							const key = [file.slice(0, -3), goal, module, mangle].join("|");
							const expected =
								baseline[/** @type {keyof typeof baseline} */ (key)];
							if (
								JSON.stringify({ first, next, plain, renamed, transcripts }) !==
								JSON.stringify(expected)
							)
								throw Error("literal new authored diagnostic phase changed");
						} else if (
							Object.values(transcripts).some(
								(value) => value !== transcripts.source
							)
						)
							throw Error("literal new native behavior changed");
						if (file === "index.js" && goal === "module" && first !== next)
							throw Error("literal new second pass changed");
						if (first !== plain)
							throw Error("literal new plain printing changed");

						if (
							file === "isolated.js" &&
							goal === "module" &&
							first !== "x=[new 1];"
						)
							throw Error("literal constructor arguments stayed");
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
						)
							throw Error("literal new mapping changed output");
						const trace = new TraceMap(mapped.map),
							generated = mapped.code.split("\n"),
							original = source.split("\n");
						for (const [line, segments] of decodedMappings(trace).entries())
							for (const segment of segments) {
								const originalSegment =
									/** @type {[number, number, number, number]} */ (segment);
								if (
									line >= generated.length ||
									segment[0] > generated[line].length ||
									segment[0] < 0
								)
									throw Error("literal new generated map bounds");
								if (
									segment.length > 1 &&
									(originalSegment[1] < 0 ||
										originalSegment[1] >= trace.sources.length ||
										originalSegment[2] < 0 ||
										originalSegment[2] >= original.length ||
										originalSegment[3] < 0 ||
										originalSegment[3] > original[originalSegment[2]].length)
								)
									throw Error("literal new original map bounds");
							}
						profiles++;
						if (goal === "module") actualModule++;
						else actualScript++;
					}
		}
		const options = {
			mode: /** @type {const} */ ("minify"),
			sourceType: /** @type {const} */ ("module"),
			compress: {},
			mangle: false
		};

		if (
			processor.process(read("isolated.js"), {
				...options,
				compress: { expression: true }
			}).code !== "x=[new 1(3)];"
		)
			throw Error("completion option admitted");
		const source = read("index.js"),
			fresh = () =>
				new syntax.SourceProcessor()
					.use(syntax.compressionPlugin)
					.use(syntax.manglePlugin)
					.process(source, options).code;
		processor.process(source, { ...options, compress: false });
		if (processor.process(source, options).code !== fresh())
			throw Error("literal new normal reuse");
		let failed = false;
		try {
			processor.process(read("failure.js"), {
				...options,
				mangle: {
					nthIdentifier: {
						get() {
							throw Error("literal new naming failure");
						}
					}
				}
			});
		} catch (error) {
			failed =
				/** @type {Error} */ (error).message === "literal new naming failure";
		}
		const recovered =
			failed && processor.process(source, options).code === fresh();
		if (!recovered) throw Error("literal new error reuse");
		return { profiles, actualScript, actualModule, recovered };
	} finally {
		for (const file of fs.readdirSync(temporary))
			fs.unlinkSync(path.join(temporary, file));
		fs.rmdirSync(temporary);
	}
};
