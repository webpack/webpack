"use strict";

/**
 * Checks empty local declarations against current users and their original owner.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} result the checked print
 * @param {import("../../../helpers/fixture").CheckContext} context the original input
 * @returns {{ profiles: number, actualScript: number, actualModule: number, recovered: boolean }} executed goals and writer recovery
 */
module.exports.regionalBindings = (result, context) => {
	if (!result || Array.isArray(result))
		throw new Error("regional print is absent");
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
	const start = fs.readFileSync(
		path.join(__dirname, "native-start.js"),
		"utf8"
	);
	const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "webpack-regional-"));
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
		if (answer.length === 0) throw new Error("regional input did not execute");
		transcripts.set(key, answer);
		return answer;
	};
	try {
		for (const file of [
			"index.js",
			"captures.js",
			"classes.js",
			"parameters.js",
			"eval.js",
			"comments.js",
			"bindings.js",
			"loops.js",
			"directives.js",
			"frames.js",
			"async-generator.js",
			"nested-empty.js",
			"owner-new.js",
			"owner-member.js",
			"owner-handed.js"
		]) {
			const source =
				file === "index.js"
					? context.source
					: fs.readFileSync(path.join(__dirname, file), "utf8");
			for (const sourceType of /** @type {const} */ (["script", "module"])) {
				if (file === "parameters.js" && sourceType === "script") continue;
				const expected = execute(source, sourceType);
				for (const module of [false, true]) {
					const options = {
						mode: /** @type {const} */ ("minify"),
						sourceType,
						module,
						compress: {},
						mangle: !file.startsWith("owner-"),
						format: { comments: /** @type {const} */ ("all") }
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
						execute(first, sourceType) !== expected ||
						execute(next, sourceType) !== expected ||
						mapped.code !== first ||
						!mapped.map ||
						!mapped.map.sourcesContent ||
						mapped.map.sourcesContent[0] !== source
					)
						throw new Error(file + " changed as " + sourceType);
					if (file === "index.js" && sourceType === "module") {
						if (first !== next || /function [\w$]+\(\)\{\}/.test(first)) {
							throw new Error(
								"empty local declaration survived its last users"
							);
						}
						if (result.code !== first)
							throw new Error("checked print diverged");
					}
					if (
						file === "comments.js" &&
						(!first.includes("preserve inner declaration") ||
							!first.includes("ordinary regional option"))
					)
						throw new Error("empty declaration lost its annotation");
					if (
						file.startsWith("owner-") &&
						(first.match(/function empty\(\)\{\}/g) || []).length !== 2
					) {
						throw new Error("an exposed owner lost its empty declaration");
					}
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
							throw new Error("retained declaration anchor moved");
					}
					profiles++;
					if (sourceType === "script") actualScript++;
					else actualModule++;
				}
			}
		}
		const quoted = fs.readFileSync(
			path.join(__dirname, "quoted-exercised.js"),
			"utf8"
		);
		const invoke = fs.readFileSync(
			path.join(__dirname, "quoted-invoke.js"),
			"utf8"
		);
		for (const mangle of [false, true]) {
			const infix = mangle ? "mangled-" : "";
			const referenceFirst = fs
				.readFileSync(
					path.join(__dirname, "quoted-reference-" + infix + "first.js"),
					"utf8"
				)
				.trim();
			const referenceNext = fs
				.readFileSync(
					path.join(__dirname, "quoted-reference-" + infix + "next.js"),
					"utf8"
				)
				.trim();
			const firstOutput = execute(referenceFirst + "\n" + invoke, "module");
			const nextOutput = execute(referenceNext + "\n" + invoke, "module");
			for (const module of [false, true]) {
				const given = {
					mode: /** @type {const} */ ("minify"),
					sourceType: /** @type {const} */ ("module"),
					module,
					compress: {},
					mangle
				};
				const first = processor.process(quoted, given).code;
				const next = processor.process(first, { ...given, mangle: false }).code;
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
						/** @returns {string} a name, unless the deliberate failure ends naming */
						get() {
							throw new Error("regional naming failure");
						}
					}
				}
			});
		} catch (error) {
			failed =
				error instanceof Error && error.message === "regional naming failure";
		}
		const fresh = new syntax.SourceProcessor()
			.use(syntax.compressionPlugin)
			.use(syntax.manglePlugin)
			.process(context.source, options).code;
		const recovered =
			failed && processor.process(context.source, options).code === fresh;
		if (!recovered) throw new Error("regional writer recovery failed");
		return { profiles, actualScript, actualModule, recovered };
	} finally {
		for (const file of fs.readdirSync(temporary)) {
			fs.unlinkSync(path.join(temporary, file));
		}
		fs.rmdirSync(temporary);
	}
};
