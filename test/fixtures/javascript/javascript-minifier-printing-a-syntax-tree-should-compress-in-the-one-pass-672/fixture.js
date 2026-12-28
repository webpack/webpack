"use strict";

/** @typedef {import("../../../../lib/javascript/syntax-parser").JavascriptProcessOptions & { mode: "minify" | "beautify" }} Options */
/** @typedef {{ first: string, next: string, plain: string, renamed: string, renamePlain: string }} Phases */
/** @typedef {{ name: string, file: string, sourceType: "script" | "module", options: Options, unchanged: boolean, unchangedPhases?: (keyof Phases)[], sourceEquivalent: boolean, control: Phases }} Profile */
/** @typedef {{ lines: string[], threw: { name: string, message: string } | null, goal: "script" | "module", namespace: string[] | null, probe: { strict: boolean, arguments: boolean } }} Receipt */

/**
 * Checks private native aliases against actual call owners.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result the print
 * @param {import("../../../helpers/fixture").CheckContext} context the original input
 * @returns {{ profiles: number, actualScript: number, actualModule: number, recovered: boolean, originalExecuted: boolean }} checked owners
 */
module.exports.nativeAliasData = (_result, context) => {
	const fs = require("fs");
	const os = require("os");
	const path = require("path");
	const { execFileSync } = require("child_process");
	const { TraceMap, eachMapping } = require("@jridgewell/trace-mapping");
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
		!first.includes('"ab"') ||
		processor.process(first, { ...canonical, mangle: false }).code !== first
	) {
		throw new Error("the private native alias still blocks the string join");
	}
	const directory = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-native-alias-")
	);
	/** @type {Map<string, string>} */
	const receipts = new Map();
	/**
	 * Runs source or output in the declared native goal without message normalization.
	 * @param {string} code the program
	 * @param {"script" | "module"} goal its actual goal
	 * @returns {string} the raw receipt
	 */
	const execute = (code, goal) => {
		const key = `${goal}\0${code}`;
		const old = receipts.get(key);
		if (old !== undefined) return old;
		const file = path.join(
			directory,
			`${receipts.size}.${goal === "module" ? "mjs" : "js"}`
		);
		fs.writeFileSync(file, code);
		const output = execFileSync(
			process.execPath,
			[path.join(__dirname, "native.cjs"), file, goal],
			{ encoding: "utf8", timeout: 5000 }
		);
		/** @type {Receipt} */
		const answer = JSON.parse(output);
		if (
			goal === "module" &&
			(!answer.probe.strict ||
				!answer.probe.arguments ||
				(answer.threw === null && !Array.isArray(answer.namespace)))
		) {
			throw new Error("the native-alias guard did not execute as Module");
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
			const options = profile.options;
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
			for (const phase of /** @type {const} */ ([
				"first",
				"next",
				"plain",
				"renamed",
				"renamePlain"
			])) {
				if (
					(profile.unchanged || profile.unchangedPhases?.includes(phase)) &&
					phases[phase] !== profile.control[phase]
				) {
					throw new Error(`${profile.name} changed an excluded argument owner`);
				}
			}
			const sourceReceipt = execute(source, profile.sourceType);
			/** @type {Receipt} */
			const sourceAnswer = JSON.parse(sourceReceipt);
			if (
				profile.name === "positive" &&
				sourceAnswer.lines.join("\n") !== "1|false|ab"
			)
				throw new Error("the self-contained alias analog was not exercised");
			if (
				profile.name === "authored-error" &&
				sourceAnswer.lines.join("\n") !==
					"get-before-throw\nmessage-read\ncaught Error exact authored message"
			)
				throw new Error("the native mutation message getter was not exercised");
			for (const phase of /** @type {const} */ ([
				"first",
				"next",
				"plain",
				"renamed",
				"renamePlain"
			])) {
				// Reflected negatives already vary by phase. Preserve each exact control.
				const expected = profile.sourceEquivalent
					? sourceReceipt
					: execute(profile.control[phase], profile.sourceType);
				if (execute(phases[phase], profile.sourceType) !== expected) {
					throw new Error(`${profile.name} changed raw ${phase} output`);
				}
				const input =
					phase === "first"
						? source
						: phase === "renamePlain"
							? phases.renamed
							: initial;
				const printOptions =
					phase === "first"
						? options
						: phase === "next"
							? { ...options, mangle: false }
							: phase === "renamed"
								? { ...options, compress: false, mangle: true }
								: { ...options, compress: false, mangle: false };
				const mapped = processor.process(input, {
					...printOptions,
					source: profile.file,
					content: input
				});
				if (
					mapped.code !== phases[phase] ||
					mapped.map.sourcesContent[0] !== input
				) {
					throw new Error("mapping changed the native-alias print");
				}
				const generated = mapped.code.split("\n");
				const original = input.split("\n");
				eachMapping(new TraceMap(mapped.map), (mapping) => {
					if (
						mapping.generatedLine < 1 ||
						mapping.generatedLine > generated.length ||
						mapping.generatedColumn < 0 ||
						mapping.generatedColumn >
							generated[mapping.generatedLine - 1].length ||
						(mapping.originalLine !== null &&
							mapping.originalColumn !== null &&
							(mapping.originalLine < 1 ||
								mapping.originalLine > original.length ||
								mapping.originalColumn < 0 ||
								mapping.originalColumn >
									original[mapping.originalLine - 1].length))
					) {
						throw new Error("invalid native-alias mapping");
					}
				});
			}
			if (profile.sourceType === "script") actualScript++;
			else actualModule++;
		}
		// The original compiler regression has free o/x; only the physical
		// self-contained profiles above execute. Its original is compiled only.
		for (const failure of ["parse", "counter", "nested"]) {
			let failed = false;
			try {
				if (failure === "parse") {
					processor.process(
						fs.readFileSync(path.join(__dirname, "invalid.mjs"), "utf8"),
						canonical
					);
				} else {
					processor.process(context.source, {
						...canonical,
						mangle: {
							nthIdentifier: {
								get() {
									if (failure === "nested")
										new syntax.SourceProcessor()
											.use(syntax.compressionPlugin)
											.use(syntax.manglePlugin)
											.process(
												fs.readFileSync(
													path.join(__dirname, "positive.mjs"),
													"utf8"
												),
												canonical
											);
									throw new Error("native-alias counter stop");
								},
								reset() {},
								consider() {},
								sort() {}
							}
						}
					});
				}
			} catch (error) {
				failed =
					error instanceof Error &&
					(failure === "parse"
						? error.name === "SyntaxError"
						: error.message ===
							(failure === "nested"
								? "javascript syntax: process() is already running; a visitor cannot start another JavaScript walk"
								: "native-alias counter stop"));
			}
			if (
				!failed ||
				processor.process(context.source, canonical).code !== first
			) {
				throw new Error(`native-alias state survived ${failure}`);
			}
		}
		return {
			profiles: profiles.length,
			actualScript,
			actualModule,
			recovered: true,
			originalExecuted: false
		};
	} finally {
		for (const file of fs.readdirSync(directory))
			fs.unlinkSync(path.join(directory, file));
		fs.rmdirSync(directory);
	}
};
