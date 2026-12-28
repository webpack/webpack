"use strict";

/** @typedef {import("../../../../lib/javascript/syntax-parser").JavascriptProcessOptions & { mode: "minify" | "beautify" }} Options */
/** @typedef {{ first: string, next: string, plain: string, renamed: string, renamePlain: string }} Phases */
/** @typedef {{ name: string, file: string, sourceType: "script" | "module", options: Options, unchanged: boolean, sourceEquivalent: boolean, control: Phases }} Profile */
/** @typedef {{ lines: string[], threw: { name: string, message: string } | null, namespace: string[] | null, probe: { strict: boolean, arguments: boolean } }} Receipt */

/**
 * Checks the exact return pair born when a switch becomes an if.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result the print
 * @param {import("../../../helpers/fixture").CheckContext} context the original input
 * @returns {{ profiles: number, actualScript: number, actualModule: number, recovered: boolean }} checked owners
 */
module.exports.switchReturnData = (_result, context) => {
	const fs = require("fs");
	const os = require("os");
	const path = require("path");
	const { execFileSync } = require("child_process");
	const {
		TraceMap,
		eachMapping,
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
		!first.includes('?"one":"other"') ||
		processor.process(first, { ...canonical, mangle: false }).code !== first
	) {
		throw new Error("the new if still lacks its adjacent return pair");
	}
	const directory = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-switch-return-")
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
			[
				path.join(
					__dirname,
					"..",
					"minify-empty-break-loop-body-boundaries",
					"native.cjs"
				),
				file,
				goal
			],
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
			throw new Error("the switch return guard did not execute as Module");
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
			if (
				profile.unchanged &&
				JSON.stringify(phases) !== JSON.stringify(profile.control)
			) {
				throw new Error(`${profile.name} changed an excluded switch owner`);
			}
			const sourceReceipt = execute(source, profile.sourceType);
			/** @type {Receipt} */
			const sourceAnswer = JSON.parse(sourceReceipt);
			if (
				profile.name === "original" &&
				(sourceAnswer.threw !== null ||
					sourceAnswer.lines.join("\n") !== "1 3 undefined\none other")
			) {
				throw new Error("the original switch effects were not exercised");
			}
			if (
				profile.name === "quoted-eight" &&
				(!sourceAnswer.namespace?.includes("probe") ||
					!sourceAnswer.lines.some((line) => line.startsWith("caught ")) ||
					!sourceAnswer.lines.some((line) => line.startsWith("class ")))
			) {
				throw new Error("the quoted callback and class were not invoked");
			}
			if (
				profile.name === "comments-all" &&
				!initial.includes("ordinary exit owner")
			) {
				throw new Error("the ordinary exit comment was not retained");
			}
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
					throw new Error("mapping changed the switch return print");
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
						throw new Error("invalid switch return mapping");
					}
				});
			}
			if (profile.sourceType === "script") actualScript++;
			else actualModule++;
		}
		const mapped = processor.process(context.source, {
			...canonical,
			source: "index.js",
			content: context.source
		});
		const literal = mapped.code.indexOf('"one"');
		const position = originalPositionFor(new TraceMap(mapped.map), {
			line: 1,
			column: literal
		});
		const offset = context.source.indexOf('"one"');
		const before = context.source.slice(0, offset);
		if (
			position.source !== "index.js" ||
			position.line !== before.split("\n").length ||
			position.column !== offset - before.lastIndexOf("\n") - 1
		) {
			throw new Error("the merged return lost its original literal mapping");
		}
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
													path.join(__dirname, "prefix.mjs"),
													"utf8"
												),
												canonical
											);
									throw new Error("switch return counter stop");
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
								: "switch return counter stop"));
			}
			if (
				!failed ||
				processor.process(context.source, canonical).code !== first
			) {
				throw new Error(`switch return state survived ${failure}`);
			}
		}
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
