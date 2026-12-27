"use strict";

/**
 * Checks a complete numeric Program and the carriers it must retain.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} result the print
 * @param {import("../../../helpers/fixture").CheckContext} context the source
 * @returns {void}
 */
module.exports.programUpdates = (result, context) => {
	if (
		!result ||
		Array.isArray(result) ||
		result.code !== 'console.log(1,"undefined");'
	) {
		throw new Error("The known update kept its private storage");
	}
	const fs = require("fs");
	const os = require("os");
	const path = require("path");
	const vm = require("vm");
	const { execFileSync } = require("child_process");
	const { gzipSync } = require("zlib");
	const {
		TraceMap,
		eachMapping,
		originalPositionFor
	} = require("@jridgewell/trace-mapping");
	const {
		runsModules
	} = require("../../../helpers/syntaxInvariants/javascript");
	const syntax = require("webpack").javascript.syntax;
	const processor = () =>
		new syntax.SourceProcessor()
			.use(syntax.compressionPlugin)
			.use(syntax.manglePlugin);
	const writer = processor();
	const read = (/** @type {string} */ file) =>
		fs.readFileSync(path.join(__dirname, file), "utf8");
	/**
	 * @typedef {object} Profile
	 * @property {string} name source file
	 * @property {"script" | "module"} goal actual parse goal
	 * @property {boolean | null} hint independent module hint
	 * @property {boolean} mangle initial naming option
	 * @property {Partial<import("../../../../lib/javascript/syntax-parser").JavascriptProcessOptions> & { mode?: "minify" | "beautify" }} extra other actual options
	 * @property {string | null} prefix unchanged native setup file
	 * @property {string | null} invoke unchanged native continuation file
	 * @property {boolean} unchanged whether all phase bytes are held
	 * @property {string} label option label
	 */
	const profiles = /** @type {Profile[]} */ (JSON.parse(read("profiles.json")));
	/** @typedef {{first:string,next:string,plain:string,renamed:string,renamePlain:string}} Phases */
	const references = /** @type {Record<string, Record<string, Phases>>} */ (
		JSON.parse(read("phase-references.json"))
	);
	const localBaselines = /** @type {Record<string, string[]>} */ (
		JSON.parse(read("local-baselines.json"))
	);
	const host = process.versions.bun ? "bun" : "node";
	const temporary = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-program-updates-")
	);
	/** @type {Map<string, {lines:string[],threw:{constructor:string,name:string,message:string}|null,namespace:string[]|null,probe:{strict:boolean,arguments:boolean}}>} */
	const cache = new Map();
	/**
	 * @param {string} code a full program
	 * @param {"script" | "module"} goal actual goal
	 * @param {string | null=} prefix native setup
	 * @param {string | null=} invoke native continuation
	 * @returns {{lines:string[],threw:{constructor:string,name:string,message:string}|null,namespace:string[]|null,probe:{strict:boolean,arguments:boolean}}} native record with raw messages
	 */
	const execute = (code, goal, prefix, invoke) => {
		const source =
			(prefix ? read(prefix) + "\n" : "") +
			code +
			"\n" +
			(invoke ? read(invoke) : "");
		const key = goal + "\0" + source;
		const previous = cache.get(key);
		if (previous) return previous;
		const file = path.join(
			temporary,
			cache.size + (goal === "module" ? ".mjs" : ".js")
		);
		fs.writeFileSync(file, source);
		const answer = /** @type {ReturnType<typeof execute>} */ (
			JSON.parse(
				execFileSync(
					process.execPath,
					[path.join(__dirname, "owned-native.cjs"), file, goal],
					{ encoding: "utf8", timeout: 5000 }
				)
			)
		);
		if (
			goal === "module" &&
			(!answer.probe.strict ||
				!answer.probe.arguments ||
				(!answer.threw && !Array.isArray(answer.namespace)))
		) {
			throw new Error("The actual Module guard did not execute");
		}
		cache.set(key, answer);
		return answer;
	};
	try {
		const mappedRead = writer.process(context.source, {
			mode: /** @type {const} */ ("minify"),
			sourceType: /** @type {const} */ ("module"),
			module: true,
			compress: {},
			mangle: true,
			source: "index.js",
			content: context.source
		});
		if (!mappedRead.map || mappedRead.code !== result.code)
			throw new Error("The update map changed its code");
		const location = originalPositionFor(new TraceMap(mappedRead.map), {
			line: 1,
			column: mappedRead.code.indexOf("1")
		});
		const before = context.source
			.slice(0, context.source.lastIndexOf("count"))
			.split("\n");
		if (
			location.source !== "index.js" ||
			location.line !== before.length ||
			location.column !== before[before.length - 1].length
		)
			throw new Error("The computed digit lost its original reader mapping");
		for (let index = 0; index < profiles.length; index++) {
			const profile = profiles[index];
			if (profile.goal === "module" && !runsModules()) continue;
			const source = read(profile.name + ".js");
			if (profile.name === "quoted-eight") {
				try {
					new vm.Script(source);
				} catch (error) {
					if (error instanceof SyntaxError) continue;
					throw error;
				}
			}
			const options = {
				mode: /** @type {const} */ ("minify"),
				sourceType: profile.goal,
				...(profile.hint === null ? {} : { module: profile.hint }),
				compress: {},
				mangle: profile.mangle,
				...profile.extra
			};
			const first = writer.process(source, options).code;
			const next = writer.process(first, { ...options, mangle: false }).code;
			const plain = writer.process(first, {
				...options,
				mode: /** @type {const} */ ("minify"),
				compress: false,
				mangle: false
			}).code;
			const renamed = writer.process(first, {
				...options,
				mode: /** @type {const} */ ("minify"),
				compress: false,
				mangle: true
			}).code;
			const renamePlain = writer.process(renamed, {
				...options,
				mode: /** @type {const} */ ("minify"),
				compress: false,
				mangle: false
			}).code;
			const phases = { first, next, plain, renamed, renamePlain };
			if (
				profile.goal === "module" &&
				(profile.name === "inc" || profile.name === "dec") &&
				Object.keys(profile.extra).length === 0
			) {
				const literal =
					profile.name === "inc"
						? 'console.log(1,"undefined");'
						: "console.log(7,1);";
				if (
					first !== literal ||
					next !== first ||
					plain !== first ||
					renamed !== first ||
					renamePlain !== first
				)
					throw new Error("A numeric update did not settle at its sink");
			}
			if (
				gzipSync(first, { level: 9 }).length >
				gzipSync(localBaselines[host][index], { level: 9 }).length
			)
				throw new Error(
					"The local compressor grew for a numeric Program: " + index
				);
			const expected = execute(
				source,
				profile.goal,
				profile.prefix,
				profile.invoke
			);
			if (profile.unchanged) {
				const reference = references[host][index];
				for (const phase of /** @type {const} */ ([
					"first",
					"next",
					"plain",
					"renamed",
					"renamePlain"
				])) {
					if (phases[phase] !== reference[phase])
						throw new Error("A held carrier changed: " + index + " " + phase);
				}
			}
			for (const phase of /** @type {const} */ (["first", "next", "renamed"])) {
				const actual = execute(
					phases[phase],
					profile.goal,
					profile.prefix,
					profile.invoke
				);
				if (profile.unchanged) {
					// Known baseline engine wording stays an exact phase control.
					const originalPhase = execute(
						references[host][index][phase],
						profile.goal,
						profile.prefix,
						profile.invoke
					);
					if (JSON.stringify(actual) !== JSON.stringify(originalPhase))
						throw new Error("Raw held output changed");
				} else if (JSON.stringify(actual) !== JSON.stringify(expected)) {
					throw new Error(
						"A Program changed its output: " + index + " " + phase
					);
				}
			}
			const mapped = writer.process(source, {
				...options,
				source: profile.name + ".js",
				content: source
			});
			if (
				mapped.code !== first ||
				!mapped.map ||
				!mapped.map.sourcesContent ||
				mapped.map.sourcesContent[0] !== source
			)
				throw new Error("A Program mapping changed its code");
			const generated = mapped.code.split("\n"),
				original = source.split("\n");
			eachMapping(new TraceMap(mapped.map), (mapping) => {
				if (
					mapping.generatedLine < 1 ||
					mapping.generatedLine > generated.length ||
					mapping.generatedColumn < 0 ||
					mapping.generatedColumn >
						generated[mapping.generatedLine - 1].length ||
					(mapping.originalLine !== null &&
						(mapping.originalLine < 1 ||
							mapping.originalLine > original.length ||
							mapping.originalColumn < 0 ||
							mapping.originalColumn >
								original[mapping.originalLine - 1].length))
				)
					throw new Error("A mapping left its source");
			});
		}
		for (const sourceType of /** @type {const} */ (["script", "module"])) {
			if (sourceType === "module" && !runsModules()) continue;
			const options = {
				mode: /** @type {const} */ ("minify"),
				sourceType,
				module: true,
				compress: {},
				mangle: true
			};
			for (const fail of [false, true]) {
				writer.process(context.source, options);
				let caught = false;
				try {
					writer.process(
						read("reuse-failure.js"),
						fail
							? {
									...options,
									mangle: {
										nthIdentifier: {
											get() {
												throw new Error("planned update failure");
											}
										}
									}
								}
							: options
					);
				} catch (error) {
					caught =
						error instanceof Error &&
						error.message === "planned update failure";
				}
				if (fail && !caught)
					throw new Error("The recovery guard did not throw");
				const source = read("reuse-unknown.js"),
					actual = writer.process(source, options).code,
					fresh = processor().process(source, options).code;
				if (
					actual !== fresh ||
					JSON.stringify(execute(source, sourceType)) !==
						JSON.stringify(execute(actual, sourceType))
				)
					throw new Error("A reused writer kept a numeric owner");
			}
		}
	} finally {
		for (const file of fs.readdirSync(temporary))
			fs.unlinkSync(path.join(temporary, file));
		fs.rmdirSync(temporary);
	}
};
