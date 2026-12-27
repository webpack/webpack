"use strict";

/**
 * Checks readonly storage after committed write omissions and current readers.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} result the checked print
 * @param {import("../../../helpers/fixture").CheckContext} context the original input
 * @returns {{ profiles: number, actualScript: number, actualModule: number, recovered: boolean }} executed goals and writer recovery
 */
module.exports.readonlyWrites = (result, context) => {
	if (!result || Array.isArray(result))
		throw new Error("literal print is absent");
	const fs = require("fs");
	const os = require("os");
	const path = require("path");
	const { execFileSync } = require("child_process");
	const { gzipSync } = require("zlib");
	const {
		TraceMap,
		originalPositionFor
	} = require("@jridgewell/trace-mapping");
	const syntax = require("webpack").javascript.syntax;
	const processor = () =>
		new syntax.SourceProcessor()
			.use(syntax.compressionPlugin)
			.use(syntax.manglePlugin);
	const writer = processor();
	const read = (/** @type {string} */ file) =>
		fs.readFileSync(path.join(__dirname, file), "utf8");
	const temporary = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-program-literals-")
	);
	const native = path.join(
		__dirname,
		"../minify-late-pure-declaration-guards/native.cjs"
	);
	const start = read("native-start.js");
	/** @type {Map<string,string>} */
	const traces = new Map();
	let profiles = 0;
	let actualScript = 0;
	let actualModule = 0;
	/**
	 * @param {string} code a complete program
	 * @param {"script" | "module"} goal the actual source goal
	 * @returns {string} exact program output and an export report
	 */
	const execute = (code, goal) => {
		const key = goal + "\0" + code;
		const found = traces.get(key);
		if (found !== undefined) return found;
		const file = path.join(temporary, traces.size + ".mjs");
		fs.writeFileSync(
			file,
			start +
				(goal === "module"
					? 'if ((function(a){a=2;return arguments[0]})(1)!==1) throw "Module arguments are mapped";\n'
					: "") +
				code
		);
		const answer = execFileSync(
			process.execPath,
			[native, file, goal, "exports"],
			{ encoding: "utf8", timeout: 5000 }
		);
		if (!answer.trim()) throw new Error("literal guard did not execute");
		traces.set(key, answer);
		return answer;
	};
	try {
		if (result.code !== "console.log(0);")
			throw new Error("discounted write owners kept their storage");
		for (const file of [
			"index.js",
			"../one-pass-loop-test-joining-an-if-whose-var-prints-apart/index.js",
			"standing-live.js",
			"written-options.js",
			"written-effects.js",
			"refs-and-orders.js",
			"moved-eval.js",
			"placement-negatives.js",
			"directive-and-comments.js"
		]) {
			const source = file === "index.js" ? context.source : read(file);
			for (const sourceType of /** @type {const} */ (["script", "module"])) {
				const expected = execute(source, sourceType);
				for (const module of [false, true]) {
					const options = {
						mode: /** @type {const} */ ("minify"),
						sourceType,
						module,
						compress: {},
						mangle: true
					};
					const first = writer.process(source, options).code;
					const next = writer.process(first, {
						...options,
						mangle: false
					}).code;
					const renamed = writer.process(first, {
						...options,
						compress: false,
						mangle: true
					}).code;
					const mapped = writer.process(source, {
						...options,
						source: file,
						content: source
					});
					if (
						writer.process(first, {
							...options,
							compress: false,
							mangle: false
						}).code !== first ||
						writer.process(renamed, {
							...options,
							compress: false,
							mangle: false
						}).code !== renamed
					)
						throw new Error("literal grammar changed on reprint");
					if (
						execute(first, sourceType) !== expected ||
						execute(next, sourceType) !== expected ||
						execute(renamed, sourceType) !== expected ||
						mapped.code !== first ||
						!mapped.map ||
						mapped.map.sourcesContent?.[0] !== source
					)
						throw new Error(file + " changed as " + sourceType);
					if (
						file === "index.js" &&
						sourceType === "module" &&
						(first !== "console.log(0);" || first !== next)
					)
						throw new Error(
							"literal read did not consume the finalized initializer"
						);
					if (
						sourceType === "module" &&
						(file === "index.js" || file.startsWith("../one-pass-loop-"))
					) {
						const digit = file === "index.js" ? "0" : "1";
						if (first !== "console.log(" + digit + ");" || first !== next)
							throw new Error(
								"a committed write still blocked its final reader"
							);
						const position = originalPositionFor(new TraceMap(mapped.map), {
							line: 1,
							column: first.indexOf("(" + digit) + 1
						});
						if (
							position.line !== 1 ||
							position.column !== source.indexOf(digit)
						)
							throw new Error("forwarded digit lost its initializer mapping");
					}
					if (file === "directive-and-comments.js") {
						if (
							!first.includes("kept storage") ||
							!first.includes("kept argument") ||
							(first.match(/var /g) || []).length !== 3
						)
							throw new Error("retained Program tokens lost storage ownership");
						if (
							sourceType === "module" &&
							gzipSync(first, { level: 9 }).length > 103
						)
							throw new Error("retained comments increased compressed size");
					}
					const generated = first.indexOf('"after"');
					const original = source.indexOf('"after"');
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
							throw new Error("retained call anchor moved");
					}
					profiles++;
					if (sourceType === "script") actualScript++;
					else actualModule++;
				}
			}
		}
		for (const comments of /** @type {const} */ (["all", false])) {
			const source = read("directive-and-comments.js");
			const options = {
				mode: /** @type {const} */ ("minify"),
				sourceType: /** @type {const} */ ("module"),
				module: false,
				compress: {},
				mangle: true,
				format: { comments }
			};
			const first = writer.process(source, options).code;
			if (execute(first, "module") !== execute(source, "module"))
				throw new Error("comment filtering changed output");
			if (
				comments === "all"
					? !first.includes("kept storage") || !first.includes("kept argument")
					: first.includes("kept") || first.includes("var ")
			)
				throw new Error("comment mode lost its owner barrier");
			profiles++;
			actualModule++;
		}
		const annotated = read("written-options.js");
		const keptAnnotation = writer.process(annotated, {
			mode: "minify",
			sourceType: "module",
			module: true,
			compress: {},
			mangle: true,
			format: { comments: "all" }
		}).code;
		if (
			!keptAnnotation.includes("ordinary written alias option") ||
			execute(keptAnnotation, "module") !== execute(annotated, "module")
		)
			throw new Error("ordinary comment option was not applied");
		profiles++;
		actualModule++;
		/** @type {Record<string, Record<string, {first:string,next:string,renamed:string}>>} */
		const references = JSON.parse(read("phase-references.json"));
		for (const name of [
			"quoted-written",
			"written-native-derived",
			"native-callers"
		]) {
			const source = read(name + ".js");
			const invoke =
				name === "native-callers"
					? ""
					: read(
							name === "quoted-written"
								? "quoted-written-invoke.js"
								: "written-native-invoke.js"
						);
			for (const mangle of [false, true])
				for (const module of [false, true]) {
					const options = {
						mode: /** @type {const} */ ("minify"),
						sourceType: /** @type {const} */ ("module"),
						module,
						compress: {},
						mangle
					};
					const first = writer.process(source, options).code;
					const actual = {
						first,
						next: writer.process(first, { ...options, mangle: false }).code,
						renamed: writer.process(first, {
							...options,
							compress: false,
							mangle: true
						}).code
					};
					const expected = references[name][String(mangle)];
					for (const phase of /** @type {const} */ ([
						"first",
						"next",
						"renamed"
					]))
						if (
							actual[phase] !== expected[phase] ||
							execute(actual[phase] + "\n" + invoke, "module") !==
								execute(expected[phase] + "\n" + invoke, "module")
						)
							throw new Error("quoted body or authored native message changed");
					profiles++;
					actualModule++;
				}
		}
		const omitted = read("void-omission.mjs");
		for (const module of [false, true]) {
			const first = writer.process(omitted, {
				mode: "minify",
				sourceType: "module",
				module,
				compress: {},
				mangle: true
			}).code;
			if (first !== "var e=0;console.log(e);")
				throw new Error("missing omission discounts became invented facts");
			profiles++;
			actualModule++;
		}
		for (const comments of /** @type {const} */ (["all", false])) {
			const source = read("written-comments.js");
			const first = writer.process(source, {
				mode: "minify",
				sourceType: "module",
				module: false,
				compress: {},
				mangle: true,
				format: { comments }
			}).code;
			if (
				execute(first, "module") !== execute(source, "module") ||
				(comments === "all"
					? !first.includes("ordinary written alias option") ||
						!first.includes("external barrier") ||
						!first.includes("var ")
					: first.includes("barrier") || first.includes("var "))
			)
				throw new Error("retained Program comments lost their owner barrier");
			profiles++;
			actualModule++;
		}
		const annotatedWrite = writer.process(read("written-comments.js"), {
			mode: "minify",
			sourceType: "module",
			module: true,
			compress: {},
			mangle: true
		}).code;
		if (
			!annotatedWrite.includes("external barrier") ||
			!annotatedWrite.includes("var ")
		)
			throw new Error("default retained comments lost storage");
		profiles++;
		actualModule++;
		for (const compress of [
			{ inline: false },
			{ evaluate: false },
			{ reduce_vars: false },
			{ unused: false },
			{ sideEffects: false },
			{ defaults: false },
			{ globalDefs: { UNUSED_GLOBAL: 1 } },
			{ topRetain: ["calls"] }
		]) {
			const source = read("written-options.js");
			const options = {
				mode: /** @type {const} */ ("minify"),
				sourceType: /** @type {const} */ ("module"),
				module: true,
				compress,
				mangle: true
			};
			const first = writer.process(source, options).code;
			if (execute(first, "module") !== execute(source, "module"))
				throw new Error("disabled alias option changed output");
			profiles++;
			actualModule++;
		}
		const known = read("known-reuse.js"),
			unknown = read("unknown-reuse.js");
		let recovered = true;
		for (const sourceType of /** @type {const} */ (["script", "module"]))
			for (const fail of [false, true]) {
				const options = {
					mode: /** @type {const} */ ("minify"),
					sourceType,
					module: true,
					compress: {},
					mangle: true
				};
				writer.process(known, options);
				let caught = false;
				try {
					writer.process(
						known,
						fail
							? {
									...options,
									mangle: {
										nthIdentifier: {
											get() {
												throw new Error("planned readonly failure");
											}
										}
									}
								}
							: options
					);
				} catch (error) {
					caught =
						error instanceof Error &&
						error.message === "planned readonly failure";
				}
				const fresh = processor().process(unknown, options).code;
				const reused = writer.process(unknown, options).code;
				if (
					(fail && !caught) ||
					reused !== fresh ||
					execute(reused, sourceType) !== execute(unknown, sourceType)
				)
					recovered = false;
			}
		if (!recovered) throw new Error("literal writer recovery failed");
		return { profiles, actualScript, actualModule, recovered };
	} finally {
		for (const file of fs.readdirSync(temporary))
			fs.unlinkSync(path.join(temporary, file));
		fs.rmdirSync(temporary);
	}
};
