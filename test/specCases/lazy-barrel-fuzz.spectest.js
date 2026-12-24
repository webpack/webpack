"use strict";

// Builds seeded package-shaped projects with lazy barrel and holds each to the
// bundle's output with lazy barrel off, and to one build output whichever
// source file webpack reads late.

const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { Volume, createFsFromVolume } = require("memfs");
const webpack = require("../../");
const describeModuleGraph = require("../helpers/describeModuleGraph");
const { createRandom } = require("../helpers/jsFuzzProgram");
const { generateProject } = require("../helpers/lazyBarrelFuzzProject");
const { isInPart } = require("../helpers/testParts");

/** @import { InputFileSystem, OutputFileSystem } from "../../" */
/** @typedef {(error: Error | null, content?: string | Buffer) => void} ReadCallback */
/** @import { LazyBarrelProject } from "../helpers/lazyBarrelFuzzProject.js" */
/** @typedef {{ graph: Record<string, string>, provided: Record<string, string>, bundle: string, errors: string[] }} Result */

const SEED_COUNT = Number(process.env.LAZY_BARREL_FUZZ_SEEDS) || 40;
const SEED_TIMEOUT = 120000;
// long enough for every other read of a small project to finish first
const DELAY = 15;
const RANDOM_SCHEDULES = 3;

/** @type {number[]} */
const SEEDS = (() => {
	const seed = process.env.LAZY_BARREL_FUZZ_SEED;
	if (seed === "random") return [Math.floor(Math.random() * 1e9)];
	if (seed) return [Number(seed)];
	return Array.from({ length: SEED_COUNT }, (_, i) => i + 1);
})();

/**
 * Builds the project in memory, answering each read after its delay.
 * @param {string} root project root
 * @param {boolean} concatenateModules whether to concatenate modules
 * @param {Map<string, number>} delays milliseconds to delay each file's read
 * @returns {Promise<Result>} the make graph, provided exports of each module, the bundle and the errors
 */
const build = (root, concatenateModules, delays) =>
	new Promise((resolve, reject) => {
		/** @type {Record<string, string>} */
		let graph = {};
		const compiler = webpack({
			context: root,
			entry: "./index.js",
			mode: "production",
			devtool: false,
			output: { path: "/", filename: "main.js" },
			optimization: { minimize: false, concatenateModules },
			infrastructureLogging: { level: "none" }
		});
		compiler.hooks.thisCompilation.tap("lazy-barrel-fuzz", (compilation) => {
			// seal follows make and comes before concatenation hides modules
			compilation.hooks.seal.tap("lazy-barrel-fuzz", () => {
				graph = describeModuleGraph(compilation);
			});
		});
		const volume = new Volume();
		compiler.outputFileSystem = /** @type {OutputFileSystem} */ (
			createFsFromVolume(volume)
		);
		const inputFileSystem = /** @type {InputFileSystem} */ (
			compiler.inputFileSystem
		);
		const readFile = inputFileSystem.readFile;
		inputFileSystem.readFile = /** @type {InputFileSystem["readFile"]} */ (
			/**
			 * @param {string} file file to read
			 * @param {...(string | ReadCallback)} args options and callback
			 */
			(file, ...args) => {
				const delay = delays.get(file);
				if (delay) {
					const callback = /** @type {ReadCallback} */ (args[args.length - 1]);
					args[args.length - 1] = (
						/** @type {Parameters<ReadCallback>} */ ...result
					) => setTimeout(() => callback(...result), delay);
				}
				/** @type {(file: string, ...args: (string | ReadCallback)[]) => void} */ (
					readFile
				).call(inputFileSystem, file, ...args);
			}
		);
		compiler.run((error, stats) => {
			compiler.close(() => {
				if (error || !stats) return reject(error);
				const { compilation } = stats;
				/** @type {Record<string, string>} */
				const provided = {};
				for (const module of compilation.modules) {
					provided[module.readableIdentifier(compilation.requestShortener)] =
						JSON.stringify(
							compilation.moduleGraph
								.getExportsInfo(module)
								.getProvidedExports()
						);
				}
				resolve({
					graph,
					provided,
					// production mode emits nothing when the build has errors
					bundle: volume.existsSync("/main.js")
						? /** @type {string} */ (volume.readFileSync("/main.js", "utf8"))
						: "",
					errors: compilation.errors.map((item) => item.message)
				});
			});
		});
	});

/**
 * Runs a bundle and returns what it logged, or the error it threw.
 * @param {string} bundle the bundle
 * @returns {string} the logged lines
 */
const run = (bundle) => {
	/** @type {string[]} */
	const output = [];
	const context = vm.createContext({ __output: output });
	context.globalThis = context;
	try {
		vm.runInContext(bundle, context, { timeout: 5000 });
	} catch (error) {
		return `threw ${/** @type {Error} */ (error).message}`;
	}
	return output.join("\n");
};

/**
 * Names what differs between two builds, if anything.
 * @param {Result} actual the build to check
 * @param {Result} expected the build it must match
 * @returns {string | undefined} the difference
 */
const compare = (actual, expected) => {
	for (const name of new Set([
		...Object.keys(expected.graph),
		...Object.keys(actual.graph)
	])) {
		if (actual.graph[name] !== expected.graph[name]) {
			return `graph of ${name}:\n${expected.graph[name]}\nbecame:\n${actual.graph[name]}`;
		}
	}
	for (const name of new Set([
		...Object.keys(expected.provided),
		...Object.keys(actual.provided)
	])) {
		if (actual.provided[name] !== expected.provided[name]) {
			return `exports of ${name}: ${expected.provided[name]} became ${actual.provided[name]}`;
		}
	}
	if (actual.bundle !== expected.bundle) return "the bundle differs";
	if (String(actual.errors) !== String(expected.errors)) {
		return `errors ${JSON.stringify(expected.errors)} became ${JSON.stringify(
			actual.errors
		)}`;
	}
	return undefined;
};

/**
 * Writes the project and holds it to every check.
 * @param {number} seed the seed
 * @param {LazyBarrelProject} project the project
 * @returns {Promise<string | undefined>} the first failed check, if any
 */
const check = async (seed, project) => {
	const root = fs.realpathSync(
		fs.mkdtempSync(path.join(os.tmpdir(), "webpack-lazy-barrel-fuzz-"))
	);
	try {
		for (const [file, source] of Object.entries(project.files)) {
			fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
			fs.writeFileSync(path.join(root, file), source);
		}
		const random = createRandom(seed);
		const concatenateModules = random() < 0.5;
		/** @type {Map<string, number>} */
		const noDelays = new Map();
		const lazy = await build(root, concatenateModules, noDelays);
		if (lazy.errors.length > 0) return `errors: ${lazy.errors.join("\n")}`;
		const manifest = path.join(root, "pkg/package.json");
		fs.writeFileSync(manifest, "{}\n");
		const reference = await build(root, concatenateModules, noDelays);
		fs.writeFileSync(manifest, project.files["pkg/package.json"]);
		if (reference.errors.length > 0) {
			return `errors without lazy barrel: ${reference.errors.join("\n")}`;
		}
		const expected = run(reference.bundle);
		const actual = run(lazy.bundle);
		if (actual !== expected) {
			return `output differs from the build without lazy barrel\nexpected:\n${expected}\nactual:\n${actual}`;
		}
		const sources = project.sources.map((file) => path.join(root, file));
		/** @type {[string, Map<string, number>][]} */
		const schedules = sources.map((file) => [
			`${path.relative(root, file)} read late`,
			new Map([[file, DELAY]])
		]);
		for (let i = 0; i < RANDOM_SCHEDULES; i++) {
			schedules.push([
				`random schedule ${i}`,
				new Map(sources.map((file) => [file, Math.floor(random() * 4) * DELAY]))
			]);
		}
		for (const [name, delays] of schedules) {
			const difference = compare(
				await build(root, concatenateModules, delays),
				lazy
			);
			if (difference) return `with ${name}, ${difference}`;
		}
		return undefined;
	} finally {
		fs.rmSync(root, { recursive: true, force: true });
	}
};

describe("lazy barrel fuzz", () => {
	for (const seed of SEEDS) {
		// each part picks its own random seed, so every part runs it
		if (
			process.env.LAZY_BARREL_FUZZ_SEED !== "random" &&
			!isInPart(String(seed))
		) {
			continue;
		}

		it(
			`seed ${seed}`,
			async () => {
				const project = generateProject(seed);
				const failure = await check(seed, project);
				if (!failure) return;
				const files = Object.entries(project.files)
					.map(([file, source]) => `// ${file}\n${source}`)
					.join("\n");
				throw new Error(`seed ${seed}: ${failure}\n\n${files}`);
			},
			SEED_TIMEOUT
		);
	}
});
