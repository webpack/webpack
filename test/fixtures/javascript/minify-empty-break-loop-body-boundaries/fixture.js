"use strict";

/** @typedef {import("../../../../lib/javascript/syntax-parser").JavascriptProcessOptions & { mode: "minify" }} Options */
/** @typedef {{ first: string, next: string, plain: string, renamed: string, renamePlain: string }} Phases */
/** @typedef {{ input: string, file: string, sourceType: "script" | "module", options: Options, unchanged: boolean, sourceEquivalent: boolean, requiresStable: boolean, runtime?: "untrusted-console", control: Phases }} Profile */

/**
 * Keeps original writes conservative while a closed current return reads a formal.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result the print
 * @param {import("../../../helpers/fixture").CheckContext} context the fixture input
 * @returns {{ profiles: number, actualScript: number, actualModule: number, recovered: boolean }} verified owners
 */
module.exports.closedFormalData = (_result, context) => {
	const fs = require("fs");
	const os = require("os");
	const path = require("path");
	const { execFileSync } = require("child_process");
	const {
		TraceMap,
		decodedMappings,
		originalPositionFor
	} = require("@jridgewell/trace-mapping");
	const syntax = require("webpack").javascript.syntax;
	const processor = new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin);
	/** @type {Options} */
	const canonical = {
		mode: "minify",
		sourceType: "module",
		module: true,
		compress: {},
		mangle: true
	};
	const first = processor.process(context.source, canonical).code;
	if (
		!first.startsWith("console.log(0,") ||
		processor.process(first, { ...canonical, mangle: false }).code !== first
	) {
		throw new Error("the closed current formal return still needs compression");
	}
	const directory = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-closed-formal-")
	);
	/** @type {Map<string, string>} */
	const receipts = new Map();
	/**
	 * Runs a phase in its actual goal, preserving every authored message.
	 * @param {string} code the written input or output
	 * @param {"script" | "module"} goal its actual goal
	 * @param {"untrusted-console" | undefined} protocol the untrusted native console control
	 * @returns {string} the raw native receipt
	 */
	const execute = (code, goal, protocol) => {
		const key = `${goal}\0${protocol || "normal"}\0${code}`;
		const old = receipts.get(key);
		if (old !== undefined) return old;
		const file = path.join(
			directory,
			`${receipts.size}.${goal === "module" ? "mjs" : "js"}`
		);
		fs.writeFileSync(file, code);
		const output = execFileSync(
			process.execPath,
			[path.join(__dirname, "native.cjs"), file, goal, protocol || "normal"],
			{ encoding: "utf8", timeout: 5000 }
		);
		/** @type {{ lines: string[], goal: string, namespace: string[] | null, threw: { name: string } | null, probe: { strict: boolean, arguments: boolean } }} */
		const result = JSON.parse(output);
		if (
			result.goal !== goal ||
			(goal === "module" &&
				(!result.probe.strict ||
					!result.probe.arguments ||
					(result.threw === null && !Array.isArray(result.namespace))))
		) {
			throw new Error(
				"the closed-formal guard did not execute in its actual goal"
			);
		}
		receipts.set(key, output);
		return output;
	};
	/** @type {Profile[]} */
	const profiles = JSON.parse(
		fs.readFileSync(path.join(__dirname, "profiles.json"), "utf8")
	);
	let actualScript = 0;
	let actualModule = 0;
	try {
		for (const profile of profiles) {
			const source = fs.readFileSync(
				path.join(__dirname, profile.file),
				"utf8"
			);
			const options = {
				...profile.options,
				mode: /** @type {const} */ ("minify")
			};
			const initial = processor.process(source, options).code;
			/** @type {Phases} */
			const phases = {
				first: initial,
				next: processor.process(initial, { ...options, mangle: false }).code,
				plain: processor.process(initial, {
					...options,
					compress: false,
					mangle: false
				}).code,
				renamed: processor.process(initial, {
					...options,
					compress: false,
					mangle: true
				}).code,
				renamePlain: ""
			};
			phases.renamePlain = processor.process(phases.renamed, {
				...options,
				compress: false,
				mangle: false
			}).code;
			if (
				profile.unchanged &&
				JSON.stringify(phases) !== JSON.stringify(profile.control)
			) {
				throw new Error(`${profile.input} changed an excluded source owner`);
			}
			const sourceReceipt = execute(
				source,
				profile.sourceType,
				profile.runtime
			);
			if (profile.runtime === "untrusted-console") {
				/** @type {{ threw: { constructor: string, name: string } | null }} */
				const answer = JSON.parse(sourceReceipt);
				if (
					answer.threw === null ||
					answer.threw.constructor !== "TypeError" ||
					answer.threw.name !== "TypeError"
				)
					throw new Error("the untrusted console guard did not throw");
			}
			if (profile.input === "quoted-eight") {
				/** @type {{ lines: string[], namespace: string[] | null, threw: { name: string } | null }} */
				const answer = JSON.parse(sourceReceipt);
				if (
					answer.threw !== null ||
					answer.namespace === null ||
					!answer.namespace.includes("probe") ||
					!answer.lines.some((line) => line.startsWith("caught "))
				)
					throw new Error("the quoted callback guard was not invoked");
			}
			if (profile.input === "original") {
				/** @type {{ lines: string[], threw: { name: string } | null }} */
				const answer = JSON.parse(sourceReceipt);
				if (
					answer.threw !== null ||
					answer.lines.join("\n") !== "target 0\ntarget 1\n0 2"
				)
					throw new Error(
						"the original formal guard did not run its target loops"
					);
			}
			for (const phase of /** @type {const} */ ([
				"first",
				"next",
				"plain",
				"renamed",
				"renamePlain"
			])) {
				// Reflected negative programs already differ from their source by phase.
				// Preserve each exact control phase; do not normalize authored output.
				const expected = profile.sourceEquivalent
					? sourceReceipt
					: execute(
							profile.control[phase],
							profile.sourceType,
							profile.runtime
						);
				if (profile.input === "quoted-eight") {
					/** @type {{ lines: string[], threw: { name: string } | null }} */
					const control = JSON.parse(expected);
					if (
						control.threw !== null ||
						!control.lines.some((line) => line.startsWith("caught "))
					)
						throw new Error("the control callback phase was not invoked");
				}
				if (
					execute(phases[phase], profile.sourceType, profile.runtime) !==
					expected
				)
					throw new Error(`${profile.input} changed raw ${phase} output`);
			}
			if (profile.requiresStable && phases.first !== phases.next)
				throw new Error(
					"the original formal guard still needs another compression pass"
				);
			const mapped = processor.process(source, {
				...options,
				source: profile.file,
				content: source
			});
			if (mapped.code !== initial || mapped.map.sourcesContent[0] !== source)
				throw new Error("mapping changed a closed formal print");
			const generated = mapped.code.split("\n");
			const original = source.split("\n");
			const trace = new TraceMap(mapped.map);
			for (const [line, segments] of decodedMappings(trace).entries()) {
				for (const segment of segments) {
					if (
						line >= generated.length ||
						segment[0] < 0 ||
						segment[0] > generated[line].length
					)
						throw new Error("invalid generated formal mapping");
					if (segment.length === 1) continue;
					const [, index, sourceLine, column] = segment;
					if (
						index < 0 ||
						index >= trace.sources.length ||
						sourceLine < 0 ||
						sourceLine >= original.length ||
						column < 0 ||
						column > original[sourceLine].length
					)
						throw new Error("invalid original formal mapping");
				}
			}
			if (profile.sourceType === "script") actualScript++;
			else actualModule++;
		}
		const mapped = processor.process(context.source, {
			...canonical,
			source: "index.js",
			content: context.source
		});
		const position = originalPositionFor(new TraceMap(mapped.map), {
			line: 1,
			column: mapped.code.indexOf("0,")
		});
		const offset = context.source.indexOf("scoped(0)");
		const before = context.source.slice(0, offset);
		if (
			position.source !== "index.js" ||
			position.line !== before.split("\n").length ||
			position.column !== offset - before.lastIndexOf("\n") - 1
		)
			throw new Error("the formal scalar lost its original call mapping");
		let failed = false;
		try {
			processor.process(context.source, {
				...canonical,
				mangle: {
					nthIdentifier: {
						get() {
							throw new Error("formal counter stop");
						},
						reset() {},
						consider() {},
						sort() {}
					}
				}
			});
		} catch (error) {
			failed =
				error instanceof Error && error.message === "formal counter stop";
		}
		if (!failed || processor.process(context.source, canonical).code !== first)
			throw new Error("closed-formal state survived a failed counter");
		failed = false;
		try {
			processor.process(
				fs.readFileSync(path.join(__dirname, "invalid.mjs"), "utf8"),
				canonical
			);
		} catch (error) {
			failed = error instanceof Error && error.name === "SyntaxError";
		}
		if (!failed || processor.process(context.source, canonical).code !== first)
			throw new Error("closed-formal state survived invalid syntax");
		return {
			profiles: profiles.length,
			actualScript,
			actualModule,
			recovered: true
		};
	} finally {
		for (const file of fs.readdirSync(directory))
			fs.unlinkSync(path.join(directory, file));
		fs.rmdirSync(directory);
	}
};
