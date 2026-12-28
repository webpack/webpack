"use strict";

const fs = require("fs");
const path = require("path");
const os = require("os");
const assert = require("assert");
const { execFileSync } = require("child_process");
const { createHash } = require("crypto");
const { TraceMap, decodedMappings } = require("@jridgewell/trace-mapping");
const syntax = require("webpack").javascript.syntax;

/** @typedef {import("../../../../lib/javascript/syntax-parser").JavascriptProcessOptions & {mode: "minify" | "beautify"}} Options */
/** @typedef {"first" | "next" | "plain" | "renamed" | "renamePlain"} Phase */
/** @typedef {Record<Phase, string>} Phases */
/** @typedef {{id: number, file: string, sourceHash: string, options: Options, sourceType: "script" | "module", unchanged: boolean, mustChangeFirst: boolean, control: Phases, sourceRelations: Record<"node" | "bun", Record<Phase, boolean>>, relations: {compressionStable: boolean, plainStable: boolean, renameStable: boolean, renamePlainStable: boolean}}} Profile */
/** @typedef {{lines: string[], calls: string[][], arrays: object[], threw: object | null, goal: string, namespace: string[] | null, probe: {strict: boolean, arguments: boolean}}} Observation */

/**
 * Reads written sources and checks the current call owner, effects and array allocation.
 * @param {string} source the unmodified original fixture source
 * @returns {{profiles: number, maps: number, goals: string[], recovered: boolean}} the exercised checks
 */
module.exports.check = (source) => {
	const original = fs.readFileSync(path.join(__dirname, "index.js"), "utf8");
	assert.equal(source, original);
	const phases = /** @type {const} */ ([
		"first",
		"next",
		"plain",
		"renamed",
		"renamePlain"
	]);
	/** @type {Profile[]} */
	const profiles = JSON.parse(
		fs.readFileSync(path.join(__dirname, "profiles.json"), "utf8")
	);
	const create = () =>
		new syntax.SourceProcessor()
			.use(syntax.compressionPlugin)
			.use(syntax.manglePlugin);
	const processor = create();
	const directory = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-singleton-method-")
	);
	/** @type {Map<string, Observation>} */
	const executed = new Map();
	/**
	 * @param {string} code the actual source or printed code
	 * @param {"module" | "script"} goal its actual goal
	 * @returns {Observation} every raw observation
	 */
	const run = (code, goal) => {
		const key = `${goal}\0${code}`;
		const known = executed.get(key);
		if (known) return known;
		const file = path.join(
			directory,
			`${executed.size}.${goal === "module" ? "mjs" : "js"}`
		);
		fs.writeFileSync(file, code);
		const args = process.versions.bun
			? ["--smol"]
			: ["--max-old-space-size=128"];
		args.push(path.join(__dirname, "native.cjs"), file, goal);
		/** @type {{observation: Observation, execution: {inputHash: string}}} */
		const receipt = JSON.parse(
			execFileSync(process.execPath, args, {
				encoding: "utf8",
				timeout: 10000,
				env: { ...process.env, NODE_OPTIONS: "" }
			})
		);
		assert.equal(
			receipt.execution.inputHash,
			createHash("sha256").update(code).digest("hex")
		);
		assert.equal(fs.readFileSync(file, "utf8"), code);
		assert.equal(receipt.observation.goal, goal);
		if (goal === "module") {
			assert(
				receipt.observation.probe.strict && receipt.observation.probe.arguments,
				"the source must execute as ESM"
			);
			assert(
				receipt.observation.threw !== null ||
					Array.isArray(receipt.observation.namespace)
			);
		}
		executed.set(key, receipt.observation);
		return receipt.observation;
	};
	let maps = 0;
	try {
		for (const profile of profiles) {
			const input = fs.readFileSync(path.join(__dirname, profile.file), "utf8");
			assert.equal(
				createHash("sha256").update(input).digest("hex"),
				profile.sourceHash
			);
			/** @type {Phases} */
			const printed = {
				first: "",
				next: "",
				plain: "",
				renamed: "",
				renamePlain: ""
			};
			const sourceObservation = run(input, profile.sourceType);
			for (const phase of phases) {
				const text =
					phase === "first"
						? input
						: phase === "renamePlain"
							? printed.renamed
							: printed.first;
				/** @type {Options} */
				const options = { ...profile.options };
				if (phase === "next" || phase === "plain" || phase === "renamePlain")
					options.mangle = false;
				if (phase === "plain" || phase === "renamed" || phase === "renamePlain")
					options.compress = false;
				if (phase === "renamed") options.mangle = true;
				const result = processor.process(text, {
					...options,
					source: `${profile.file}-${phase}.js`,
					content: text
				});
				printed[phase] = result.code;
				const trace = new TraceMap(result.map),
					generated = result.code.split("\n"),
					originalLines = text.split("\n");
				assert.equal(
					/** @type {string[]} */ (result.map.sourcesContent)[0],
					text
				);
				for (const [line, segments] of decodedMappings(trace).entries())
					for (const segment of segments) {
						assert(
							line < generated.length &&
								segment[0] >= 0 &&
								segment[0] <= generated[line].length
						);
						if (segment.length === 1) continue;
						assert.equal(segment[1], 0);
						assert(
							segment[2] >= 0 &&
								segment[2] < originalLines.length &&
								segment[3] >= 0 &&
								segment[3] <= originalLines[segment[2]].length
						);
					}
				maps++;
				if (profile.unchanged)
					assert.equal(
						result.code,
						profile.control[phase],
						`inactive owner ${profile.id}/${phase}`
					);
				const observation = run(result.code, profile.sourceType);
				assert.deepStrictEqual(
					observation,
					run(profile.control[phase], profile.sourceType),
					`raw phase observation ${profile.id}/${phase}`
				);
				if (
					profile.sourceRelations[process.versions.bun ? "bun" : "node"][phase]
				)
					assert.deepStrictEqual(
						observation,
						sourceObservation,
						`source observation ${profile.id}/${phase}`
					);
			}
			if (profile.mustChangeFirst)
				assert.notEqual(
					printed.first,
					profile.control.first,
					`positive owner ${profile.id}`
				);
			const relations = {
				compressionStable: printed.first === printed.next,
				plainStable: printed.first === printed.plain,
				renameStable: printed.first === printed.renamed,
				renamePlainStable: printed.renamed === printed.renamePlain
			};
			for (const key of /** @type {const} */ ([
				"compressionStable",
				"plainStable",
				"renameStable",
				"renamePlainStable"
			]))
				if (profile.relations[key])
					assert(relations[key], `lost ${key} for ${profile.id}`);
			if ([0, 3, 8, 11].includes(profile.id))
				assert(
					relations.compressionStable,
					"the original must close in one print"
				);
		}
		const options = {
			mode: /** @type {const} */ ("minify"),
			sourceType: /** @type {const} */ ("module"),
			module: true,
			compress: {},
			mangle: true
		};
		const before = processor.process(source, options);
		const { tree } = processor.process(source, {
			sourceType: "module",
			tree: true
		});
		assert(tree);
		assert.equal(processor.process(tree, options).code, before.code);
		processor.process("console.log('other')", options);
		assert.equal(processor.process(tree, options).code, before.code);
		tree.release();
		assert.throws(() => processor.process(tree, options));
		assert.throws(() => processor.process("function {", options), {
			name: "SyntaxError",
			message: "Unexpected token"
		});
		assert.deepStrictEqual(processor.process(source, options), before);
		return {
			profiles: profiles.length,
			maps,
			goals: [...new Set(profiles.map((row) => row.sourceType))].sort(),
			recovered: true
		};
	} finally {
		fs.rmSync(directory, { recursive: true, force: true });
	}
};
