"use strict";

/** @typedef {import("../../../../lib/javascript/syntax-parser").JavascriptProcessOptions & { mode?: "minify" | "beautify" }} Options */
/** @typedef {"script" | "module"} Goal */
/** @typedef {"recording" | "throwing" | "rejected"} DestinationMode */
/** @typedef {{ first: string, next: string, plain: string, renamed: string, renamePlain: string }} Phases */
/** @typedef {{ file: string, input: string, label?: string, sourceType: Goal, options: Options, positive?: boolean, unchanged?: boolean, unchangedFirst?: boolean, visitor?: boolean, replaceParseFloat?: boolean, destinations: string[], control: Phases, controlFlags: { compression: boolean, plain: boolean, rename: boolean, renamePlain: boolean } }} Profile */

/**
 * Keeps a normal native NaN answer in its actual owned array element.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result the configured print
 * @param {import("../../../helpers/fixture").CheckContext} context the written source
 * @returns {{ profiles: number, nativeProfiles: number, actualScript: number, actualModule: number, maps: number, recovered: boolean, sharedReadRefused: boolean }} the exercised checks
 */
module.exports.nativeArrayNaN = (_result, context) => {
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
	const phases = /** @type {const} */ ([
		"first",
		"next",
		"plain",
		"renamed",
		"renamePlain"
	]);
	/** @type {Options & { mode: "minify" }} */
	const canonical = {
		mode: "minify",
		sourceType: "module",
		module: true,
		compress: {},
		mangle: true
	};
	const processor = new syntax.SourceProcessor()
		.use(syntax.compressionPlugin)
		.use(syntax.manglePlugin);
	const first = processor.process(context.source, canonical).code;
	if (
		first !== processor.process(first, { ...canonical, mangle: false }).code ||
		first !== "x=[NaN,NaN,NaN,NaN,NaN];"
	) {
		throw new Error(
			"the owned native NaN array still needs a compression pass"
		);
	}
	/** @type {Profile[]} */
	const profiles = JSON.parse(
		fs.readFileSync(path.join(__dirname, "native-array-profiles.json"), "utf8")
	);
	const temporary = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-native-nan-array-")
	);
	/** @type {Map<string, string>} */
	const native = new Map();
	let actualScript = 0,
		actualModule = 0,
		nativeProfiles = 0,
		maps = 0;
	/**
	 * Runs the actual requested goal with runtime-only global destination setup.
	 * @param {string} code the original or a print, never wrapped for compilation
	 * @param {Profile} profile its goal and destination protocol
	 * @param {DestinationMode} destinationMode the setter or rejected write
	 * @returns {string} the complete native receipt, including authored text
	 */
	const execute = (code, profile, destinationMode) => {
		const packet = {
			goal: profile.sourceType,
			destinations: profile.destinations,
			destinationMode,
			replaceParseFloat: Boolean(profile.replaceParseFloat)
		};
		const key = JSON.stringify([packet, code]);
		const found = native.get(key);
		if (found !== undefined) return found;
		const file = path.join(
			temporary,
			`${native.size}.${profile.sourceType === "module" ? "mjs" : "js"}`
		);
		const config = `${file}.json`;
		fs.writeFileSync(file, code);
		fs.writeFileSync(config, JSON.stringify({ ...packet, file }));
		const transcript = execFileSync(
			process.execPath,
			[path.join(__dirname, "native-array-runner.cjs"), config],
			{ encoding: "utf8", timeout: 5000 }
		);
		/** @type {{ goal: Goal, namespace: string[] | null, threw: unknown, probe: { strict: boolean, arguments: boolean } }} */
		const answer = JSON.parse(transcript);
		if (
			answer.goal !== profile.sourceType ||
			(profile.sourceType === "module" &&
				(!answer.probe.strict ||
					!answer.probe.arguments ||
					(answer.threw === null && !Array.isArray(answer.namespace))))
		) {
			throw new Error("native NaN did not execute in the requested goal");
		}
		native.set(key, transcript);
		return transcript;
	};
	try {
		for (const profile of profiles) {
			const source = fs.readFileSync(
				path.join(__dirname, profile.file),
				"utf8"
			);
			const options = {
				mode: /** @type {const} */ ("minify"),
				...profile.options
			};
			let visitorEdits = 0;
			const owner = profile.visitor
				? new syntax.SourceProcessor()
						.use(syntax.compressionPlugin)
						.use(syntax.manglePlugin)
						.use({
							/** @param {import("../../../../lib/javascript/syntax-parser").JavascriptPath} nodePath the edited literal */
							[syntax.parser.NodeType.Literal](nodePath) {
								visitorEdits++;
								const value = nodePath.value();
								if (value !== undefined) nodePath.setValue(value);
							}
						})
				: processor;
			const initial = owner.process(source, options).code;
			/** @type {Phases} */
			const printed = {
				first: initial,
				next: owner.process(initial, { ...options, mangle: false }).code,
				plain: owner.process(initial, {
					...options,
					compress: false,
					mangle: false
				}).code,
				renamed: owner.process(initial, {
					...options,
					compress: false,
					mangle: true
				}).code,
				renamePlain: ""
			};
			printed.renamePlain = owner.process(printed.renamed, {
				...options,
				compress: false,
				mangle: false
			}).code;
			const flags = {
				compression: initial === printed.next,
				plain: initial === printed.plain,
				rename: initial === printed.renamed,
				renamePlain: printed.renamed === printed.renamePlain
			};
			for (const flag of /** @type {const} */ ([
				"compression",
				"plain",
				"rename",
				"renamePlain"
			])) {
				if (profile.controlFlags[flag] && !flags[flag])
					throw new Error(`native NaN lost ${flag}`);
			}
			if (
				(profile.unchanged &&
					phases.some((phase) => printed[phase] !== profile.control[phase])) ||
				(profile.unchangedFirst && initial !== profile.control.first)
			) {
				throw new Error(`${profile.input} changed a retained owner`);
			}
			if (profile.visitor && visitorEdits === 0)
				throw new Error("the writing visitor was not exercised");
			if (
				profile.positive &&
				profile.sourceType === "module" &&
				!flags.compression
			)
				throw new Error("an owned Module array still needs compression");
			for (const destinationMode of /** @type {DestinationMode[]} */ (
				profile.positive ? ["recording", "throwing", "rejected"] : ["recording"]
			)) {
				const original = execute(source, profile, destinationMode);
				for (const phase of phases) {
					// A reflected baseline may already differ by phase. Its exact raw
					// receipt remains the oracle; no authored string is normalized.
					const expected = profile.positive
						? original
						: execute(profile.control[phase], profile, destinationMode);
					if (execute(printed[phase], profile, destinationMode) !== expected)
						throw new Error(`${profile.input} changed ${phase} native output`);
				}
				nativeProfiles++;
			}
			const mapped = owner.process(source, {
				...options,
				source: profile.file,
				content: source
			});
			if (mapped.code !== initial || mapped.map.sourcesContent[0] !== source)
				throw new Error("mapping changed a native NaN print");
			const trace = new TraceMap(mapped.map),
				generated = mapped.code.split("\n"),
				original = source.split("\n");
			for (const [line, segments] of decodedMappings(trace).entries())
				for (const segment of segments) {
					if (
						line >= generated.length ||
						segment[0] < 0 ||
						segment[0] > generated[line].length
					)
						throw new Error("native NaN has an invalid generated mapping");
					if (segment.length === 1) continue;
					const [, sourceIndex, sourceLine, column] = segment;
					if (
						sourceIndex < 0 ||
						sourceIndex >= trace.sources.length ||
						sourceLine < 0 ||
						sourceLine >= original.length ||
						column < 0 ||
						column > original[sourceLine].length
					)
						throw new Error("native NaN has an invalid original mapping");
				}
			maps++;
			if (profile.sourceType === "script") actualScript++;
			else actualModule++;
		}
		const mapped = processor.process(context.source, {
			...canonical,
			source: "index.js",
			content: context.source
		});
		const origin = originalPositionFor(new TraceMap(mapped.map), {
			line: 1,
			column: 0
		});
		if (
			origin.source !== "index.js" ||
			origin.line !== 1 ||
			origin.column !== 0 ||
			origin.name !== "x"
		)
			throw new Error("the array lost its original destination name mapping");
		const quoted = fs.readFileSync(path.join(__dirname, "quoted.mjs"), "utf8");
		let counterFailed = false;
		try {
			processor.process(quoted, {
				...canonical,
				mangle: {
					nthIdentifier: {
						get() {
							throw new Error("owned counter failure");
						},
						reset() {},
						consider() {},
						sort() {}
					}
				}
			});
		} catch (error) {
			counterFailed =
				error instanceof Error && error.message === "owned counter failure";
		}
		if (
			!counterFailed ||
			processor.process(context.source, canonical).code !== first
		)
			throw new Error("native NaN state survived a failed counter");
		let parseFailed = false;
		try {
			processor.process(
				fs.readFileSync(path.join(__dirname, "invalid.mjs"), "utf8"),
				canonical
			);
		} catch (error) {
			parseFailed = error instanceof Error && error.name === "SyntaxError";
		}
		if (
			!parseFailed ||
			processor.process(context.source, canonical).code !== first
		)
			throw new Error("native NaN state survived a failed parse");
		const nested = new syntax.SourceProcessor()
			.use(syntax.compressionPlugin)
			.use(syntax.manglePlugin);
		let nestedAttempted = false,
			nestedRefused = false;
		processor.process(quoted, {
			...canonical,
			mangle: {
				nthIdentifier: {
					/** @param {number} index the name ordinal */
					get(index) {
						if (!nestedAttempted) {
							nestedAttempted = true;
							try {
								nested.process(context.source, canonical);
							} catch (error) {
								nestedRefused =
									error instanceof Error &&
									/already running/.test(error.message);
							}
						}
						return `owned${index}`;
					},
					reset() {},
					consider() {},
					sort() {}
				}
			}
		});
		if (
			!nestedRefused ||
			processor.process(context.source, canonical).code !== first
		)
			throw new Error("native NaN state survived an active nested print");
		const shared = {
			option: /** @type {const} */ ("compress"),
			stage: -1,
			/** @param {import("../../../../lib/javascript/syntax-printer").ParsedTree} parsed the public tree */
			apply(parsed) {
				const { tree, program } = parsed,
					{ Field, NodeType } = syntax.parser;
				const holder = tree.field(1, Field.body, program);
				if (tree.type(holder) !== NodeType.VariableDeclaration)
					throw new Error("missing shared LET carrier");
				const declarator = tree.field(0, Field.declarations, holder),
					id = tree.field(0, Field.id, declarator);
				tree.set(declarator, "init", id);
			}
		};
		const sharedCode = new syntax.SourceProcessor()
			.use(shared)
			.use(syntax.compressionPlugin)
			.use(syntax.manglePlugin)
			.process(
				fs.readFileSync(path.join(__dirname, "shared-let.mjs"), "utf8"),
				canonical
			).code;
		// This public DAG is not a valid executable source print in the baseline.
		// Its value edge must still refuse the extra native-array permission.
		if (!sharedCode.includes("x=[0/0]"))
			throw new Error("a shared LET value edge was mistaken for a binder");
		return {
			profiles: profiles.length,
			nativeProfiles,
			actualScript,
			actualModule,
			maps,
			recovered: true,
			sharedReadRefused: true
		};
	} finally {
		fs.rmSync(temporary, { recursive: true, force: true });
	}
};
