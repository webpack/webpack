"use strict";

// Builds every `test/configCases` case with the defaults a user gets, plus the
// whole applications in `test/sizeCoreReports`, and reports how large what
// webpack generated is. Run through `yarn test:size`; CI compares the report
// against the one `main` last uploaded. Nothing here asserts and nothing here
// fails: a size that moved is information, not a defect.

const { execFileSync } = require("child_process");
const { createHash } = require("crypto");
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const webpack = require("..");
const ConcatenatedModule = require("../lib/optimize/ConcatenatedModule");
const { makePathsRelative } = require("../lib/util/identifier");
const httpUrlServers = require("./configCases/asset-modules/http-url/server");
const browserslistConfigPackages = require("./helpers/browserslistConfigPackages");
const codeSizeBaselineDrift = require("./helpers/codeSizeBaselineDrift");
const codeSizeCommitLink = require("./helpers/codeSizeCommitLink");
const codeSizeInputChanges = require("./helpers/codeSizeInputChanges");
const codeSizeReportPrefixes = require("./helpers/codeSizeReportPrefixes");
const prepareOptions = require("./helpers/prepareOptions");

/**
 * @import {
 * 	AssetInfo,
 * 	Compilation,
 * 	Compiler,
 * 	Configuration,
 * 	MultiCompiler,
 * 	Module,
 * 	MultiStats,
 * 	Stats
 * } from ".."
 */

/** @import LibModule from "../lib/module/Module.js" */

/** @typedef {"raw" | "gzip" | "brotli" | "zstd"} Metric */
/** @typedef {Record<Metric, number>} Metrics */
/** @typedef {{ modules: number, bytes: number, digest: string }} Input */

/**
 * @typedef {object} CaseResult
 * @property {Metrics} metrics summed over every emitted asset
 * @property {Record<string, Metrics>} assets metrics per normalized asset name
 * @property {Input} input how much source the case handed webpack — the
 * denominator every asset size here is a function of, and the one number that
 * says whether an asset grew because webpack generates more or because the case
 * itself does
 * @property {Record<string, string[]>} runtimes runtime module names per runtime,
 * sorted — how many a runtime carries, and which ones, is the deterministic half
 * of what this measures; their bytes in isolation are not what anyone downloads
 * @property {Record<string, Metrics | null>} compilers metrics per compiler of a
 * multi-compiler case, keyed by its report prefix, null for one that emitted
 * nothing — what a case building one library per `output.library.type` is read by
 * @property {number} errors number of compilation errors
 * @property {string=} noOutput why the case emitted nothing — a build a case
 * expects to error (its own snapshot records it) counts as measured, not failed:
 * this reports size, it never asserts
 */

/**
 * @typedef {object} Report
 * @property {number} version report format version
 * @property {{ commit?: string, base?: string, node: string, cases: number, assets: number, withoutOutput: number }} meta run metadata
 * @property {Metrics} totals summed over every case
 * @property {Record<string, CaseResult>} cases result per `<category>/<case>`
 */

/**
 * @typedef {object} Change
 * @property {string} name `<case> <asset>`
 * @property {"added" | "removed" | "changed"} status change kind
 * @property {Metrics} before baseline metrics, zeroed when the asset is new
 * @property {Metrics} after current metrics, zeroed when the asset is gone
 * @property {Metrics} delta current minus baseline
 */

/**
 * @typedef {object} Buckets
 * @property {Change[]} generated assets whose case handed webpack the same source
 * digest in both runs, so a delta here is webpack generating differently
 * @property {Change[]} rebuilt assets whose case was handed different source,
 * so most of the delta is the case's own edit rather than webpack's doing
 * @property {Change[]} added assets only this run emits
 * @property {Change[]} removed assets only the baseline emitted
 */

/**
 * @typedef {object} RuntimeChange
 * @property {string} name `<case> <runtime>`
 * @property {"added" | "removed" | "changed"} status change kind
 * @property {number} before how many runtime modules it carried
 * @property {number} after how many it carries now
 * @property {string[]} added runtime modules it gained
 * @property {string[]} removed runtime modules it lost
 */

/**
 * @typedef {object} Case
 * @property {string} category case category
 * @property {string} name case name
 * @property {string} id `<category>/<case>`
 * @property {string} directory directory the case is built from
 */

const rootPath = path.resolve(__dirname, "..");
const casesPath = path.join(__dirname, "configCases");
const outputBaseDir = path.join(__dirname, "js", "size");
// Whole applications, one directory each, reported as `apps/<case>`: a config
// case isolates one feature, so only these show what a real bundle pays.
const appsPath = path.join(__dirname, "sizeCoreReports");
const APP_CATEGORY = "apps";

// Bumped whenever a compression setting or the report shape changes, so a stale
// baseline is reported as incomparable instead of compared against silently.
const REPORT_VERSION = 5;

// The settings a CDN serves static assets with, so a delta here is a delta a
// user downloads.
const GZIP_LEVEL = 9;
const BROTLI_QUALITY = 11;
const ZSTD_LEVEL = 19;

/**
 * What the emitted assets weigh: raw is what the generator wrote, the rest is
 * what a user downloads.
 * @type {Metric[]}
 */
const METRICS = ["raw", "gzip", "brotli", "zstd"];

/**
 * What an asset weighs once encoded — reported next to its raw size, since a
 * generator change and what it saves on the wire are not the same number.
 * @type {Metric[]}
 */
const COMPRESSED = ["gzip", "brotli", "zstd"];

/** @type {Record<Metric, string>} */
const METRIC_LABELS = {
	raw: "Raw",
	gzip: `Gzip (${GZIP_LEVEL})`,
	brotli: `Brotli (${BROTLI_QUALITY})`,
	zstd: `Zstd (${ZSTD_LEVEL})`
};

// The workflow greps its own pull request comment by this, so it must not change.
const COMMENT_MARKER = "<!-- code-size-report -->";

// Every table shows the same number of movers; the rest is in the uploaded
// report. Each table gets its own budget, so a pull request adding test cases
// cannot push the assets it changed out of the report with the ones it added.
const MAX_ROWS = 20;

// The hashes webpack states it put in a filename, whatever `output.hashDigest`
// spelled them in. Substituting these exact strings beats matching an alphabet:
// base26/32/64url share theirs with ordinary file names.
/** @type {("fullhash" | "chunkhash" | "modulehash" | "contenthash")[]} */
const HASH_INFO_KEYS = ["fullhash", "chunkhash", "modulehash", "contenthash"];

// Fallback for a hash nothing recorded — one a loader embedded, or a case that
// hashes a name itself. Hex only, since a broader alphabet renames real assets.
const HASH_REGEXP = /[0-9a-f]{8,}/gi;

const UNITS = ["B", "KiB", "MiB", "GiB"];

// Between a module's identity and its bytes in the digest, so the two cannot
// run together into one string two different modules could both produce.
const IDENTITY_SEPARATOR = Buffer.from([0]);

/**
 * A `[contenthash]` renames the asset on every content change, so the report
 * keys on the normalized name — otherwise every size change reads as one asset
 * removed and another added.
 * @param {string} name emitted asset name
 * @param {AssetInfo} info what webpack recorded about it
 * @returns {string} the name with every hash replaced by `[hash]`
 */
const normalizeAssetName = (name, info) => {
	/** @type {string[]} */
	const hashes = [];
	for (const key of HASH_INFO_KEYS) {
		const value = info[key];
		if (typeof value === "string") hashes.push(value);
		else if (Array.isArray(value)) hashes.push(...value);
	}
	let normalized = name;
	// Longest first: a truncated `[contenthash:8]` is a prefix of the full one,
	// and replacing the short one first would leave the rest of it behind.
	for (const hash of hashes.sort((a, b) => b.length - a.length)) {
		if (hash) normalized = normalized.split(hash).join("[hash]");
	}
	return normalized.replace(HASH_REGEXP, "[hash]");
};

/**
 * @returns {Input} the input of a case that handed webpack nothing
 */
const createInput = () => ({ modules: 0, bytes: 0, digest: "" });

/**
 * Sorted, because the order the chunks report their modules in is not stable
 * across runs and a digest that follows it would call a case rebuilt on every
 * comparison.
 * @param {string[]} digests one digest per module
 * @returns {string} the digest of the source a case handed webpack
 */
const combineDigests = (digests) =>
	digests.length === 0
		? ""
		: createHash("sha256").update(digests.sort().join("")).digest("hex");

/**
 * @returns {Metrics} zeroed metrics
 */
const createMetrics = () => ({
	raw: 0,
	gzip: 0,
	brotli: 0,
	zstd: 0
});

/**
 * @param {Metrics} target accumulator, mutated
 * @param {Metrics} source metrics to add
 * @returns {Metrics} the accumulator
 */
const addMetrics = (target, source) => {
	for (const metric of METRICS) target[metric] += source[metric];
	return target;
};

/**
 * @param {Buffer} content asset content
 * @returns {Metrics} metrics of one asset
 */
const measureAsset = (content) => ({
	raw: content.length,
	gzip: zlib.gzipSync(content, { level: GZIP_LEVEL }).length,
	brotli: zlib.brotliCompressSync(content, {
		params: {
			[zlib.constants.BROTLI_PARAM_QUALITY]: BROTLI_QUALITY,
			// Deterministic, and what a static-asset compressor knows up front.
			[zlib.constants.BROTLI_PARAM_SIZE_HINT]: content.length
		}
	}).length,
	zstd: zlib.zstdCompressSync(content, {
		params: { [zlib.constants.ZSTD_c_compressionLevel]: ZSTD_LEVEL }
	}).length
});

/**
 * ~60 config cases assert on generated code from inside a compiler hook, which
 * only resolves under jest; those assertions belong to `ConfigTestCases`, and
 * most read a bundle this harness deliberately minifies. The global is stubbed
 * rather than evaluated, so every access and call returns the stub again and
 * swallows `expect(x).not.toBe(y)` and friends alike.
 * @typedef {{ (...args: never[]): ExpectStub, [property: string]: ExpectStub | undefined }} ExpectStub
 */

// the stub is a function only so it can be called; the proxy answers the rest
const expectStub = /** @type {ExpectStub} */ (
	new Proxy(() => {}, {
		get: (target, property) => (property === "then" ? undefined : expectStub),
		apply: () => expectStub
	})
);

const globalWithExpect =
	/** @type {typeof globalThis & { expect?: ExpectStub }} */ (globalThis);
if (typeof globalWithExpect.expect === "undefined") {
	globalWithExpect.expect = expectStub;
}

/**
 * Mirrors the `ConfigTestCases` defaults, except for the two that exist only to
 * keep a bundle readable in a test (`output.pathinfo`, minification off): what
 * is measured has to be what a user ships.
 * @param {Configuration} options case configuration, mutated
 * @param {number} index index in a multi-compiler configuration
 * @param {string} testDirectory case directory
 * @param {string} outputDirectory directory to build into
 * @returns {void}
 */
const applyDefaults = (options, index, testDirectory, outputDirectory) => {
	if (!options.context) options.context = testDirectory;
	if (!options.mode) options.mode = "production";
	if (!options.entry) options.entry = "./index.js";
	if (!options.target) options.target = "async-node";
	if (!options.output) options.output = {};
	if (!options.output.path) options.output.path = outputDirectory;
	if (!options.output.filename) {
		options.output.filename = `bundle${index}${
			options.output && options.output.module ? ".mjs" : ".js"
		}`;
	}
	if (!options.optimization) options.optimization = {};
	// `optimization.minimizer` is deliberately left alone: webpack's default is
	// two compress passes plus the native CSS and HTML minifiers, so overriding it would report unminified CSS/HTML.
	if (!options.snapshot) options.snapshot = {};
	if (!options.snapshot.managedPaths) {
		options.snapshot.managedPaths = [path.resolve(rootPath, "node_modules")];
	}
	options.infrastructureLogging = {
		...options.infrastructureLogging,
		level: "error",
		progress: false
	};
};

/**
 * Loads an application's configuration, first running the `setup()` its
 * `options.mjs` may export to generate or install its sources. Only what a
 * build needs to run here is filled in; the rest is as the application says.
 * @param {string} directory application directory
 * @param {string} outputDirectory directory to build into
 * @returns {Promise<Configuration[]>} its configuration, one per compiler
 */
const loadAppOptions = async (directory, outputDirectory) => {
	// `require` of an ES module needs the Node.js this script already demands.
	const optionsPath = path.join(directory, "options.mjs");
	if (fs.existsSync(optionsPath)) {
		const { setup } = require(optionsPath);

		if (setup) await setup();
	}
	const configName = fs.existsSync(path.join(directory, "webpack.config.mjs"))
		? "webpack.config.mjs"
		: "webpack.config.js";

	const config = require(path.join(directory, configName));

	/** @type {Configuration | Configuration[]} */
	const loaded = config.default || config;
	const configs = Array.isArray(loaded) ? loaded : [loaded];
	return configs.map((options, index) => ({
		...options,
		context: directory,
		mode: options.mode || "production",
		output: {
			...options.output,
			path:
				configs.length === 1
					? outputDirectory
					: path.join(outputDirectory, options.name || String(index))
		},
		infrastructureLogging: { level: "error", progress: false }
	}));
};

/**
 * Which runtime modules each runtime carries. A count is the deterministic thing
 * to compare — it catches a runtime module added for one target and forgotten for
 * another — and the names say what moved when a count does.
 * @param {Compilation[]} compilations compilations that emitted
 * @param {string} prefix compiler name prefix for a multi-compiler case
 * @returns {Record<string, string[]>} sorted runtime module names per runtime
 */
const collectRuntimes = (compilations, prefix) => {
	/** @type {Record<string, Set<string>>} */
	const perRuntime = {};
	for (const compilation of compilations) {
		const { chunkGraph } = compilation;
		for (const chunk of compilation.chunks) {
			// A worker or `runtimeChunk` runtime is named by a hash, which would rename the
			// row on every content change — the same reason asset names are normalized.
			// Several hashed runtimes then share a row and report the union they carry.
			const runtime = (
				typeof chunk.runtime === "string"
					? chunk.runtime
					: chunk.runtime === undefined
						? "*"
						: [...chunk.runtime].sort().join("+")
			).replace(HASH_REGEXP, "[hash]");
			for (const module of chunkGraph.getChunkRuntimeModulesIterable(chunk)) {
				const key = `${prefix}${runtime}`;
				const names = perRuntime[key] || (perRuntime[key] = new Set());
				// A runtime module can hang off several chunks of one runtime.
				names.add(module.name || module.identifier());
			}
		}
	}
	return Object.fromEntries(
		Object.entries(perRuntime).map(([key, names]) => [key, [...names].sort()])
	);
};

/**
 * How much source the case handed webpack: the modules the chunks carry, sized
 * and hashed as they were before webpack transformed them. A case whose own files this
 * pull request edited feeds the build more bytes, which is why its bundle grew
 * — the report needs that apart from webpack generating more code for the same
 * input.
 * @param {Compilation} compilation compilation that emitted
 * @param {Input} input accumulator, mutated
 * @param {string[]} digests one digest per module, appended to
 * @returns {void}
 */
const collectInput = (compilation, input, digests) => {
	const { chunkGraph } = compilation;
	/** @type {Set<Module | LibModule>} */
	const seen = new Set();
	/**
	 * @param {Module | LibModule} module module reachable from a chunk
	 * @returns {void}
	 */
	const visit = (module) => {
		if (seen.has(module)) return;
		seen.add(module);
		// A concatenated module has no source of its own: what webpack was given
		// is the source of each module it absorbed.
		if (module instanceof ConcatenatedModule) {
			for (const inner of module.modules) visit(inner);
			return;
		}
		const source = module.originalSource();
		// An external or an ignored module was handed no source at all.
		if (!source) return;
		input.modules++;
		input.bytes += source.size();
		// Bytes and identity both: a module id derives from the path, and paths
		// are made relative or two machines agree on nothing.
		digests.push(
			createHash("sha256")
				.update(makePathsRelative(rootPath, module.identifier()))
				.update(IDENTITY_SEPARATOR)
				.update(source.buffer())
				.digest("hex")
		);
	};
	for (const chunk of compilation.chunks) {
		for (const module of chunkGraph.getChunkModulesIterable(chunk)) {
			visit(module);
		}
	}
};

/**
 * @param {Compiler | MultiCompiler} compiler compiler to close
 * @returns {Promise<void>} resolves once closed, errors ignored
 */
const closeCompiler = (compiler) =>
	new Promise((resolve) => {
		const done = () => resolve();
		compiler.close(done);
	});

// What changes with the Node.js release that builds a bundle, so a bundle that
// holds one differs between the size report's base and head builds.
const MACHINE_VALUES = [process.version, process.versions.v8];
/** @type {string[]} the assets holding one, as `<case>: <asset>` */
const machineValueAssets = [];

/**
 * Builds one config case and measures every asset it generated.
 * @param {Case} testCase case to measure
 * @returns {Promise<CaseResult>} measured metrics
 */
const measureCase = async ({ category, name, directory: testDirectory }) => {
	const app = category === APP_CATEGORY;
	const caseId = `${category}/${name}`;
	const outputDirectory = path.join(outputBaseDir, category, name);

	fs.rmSync(outputDirectory, { recursive: true, force: true });
	// A few cases write into the output directory from a compiler hook, before
	// webpack itself has created it.
	fs.mkdirSync(outputDirectory, { recursive: true });

	/** @type {CaseResult} */
	const result = {
		metrics: createMetrics(),
		assets: {},
		input: createInput(),
		runtimes: {},
		compilers: {},
		errors: 0
	};

	/** @type {{ afterExecute?: (options: Configuration) => void }} */
	let testConfig = {};
	try {
		// Required, not just read: a case's `test.config.js` may set its fixture up
		// as a side effect of loading (the `browserslist` cases write a package
		// into `node_modules`) and undo it in `afterExecute`.
		testConfig = require(path.join(testDirectory, "test.config.js"));
	} catch (_err) {
		// The case has no test.config.js
	}

	/** @type {Configuration[]} */
	let optionsArr;
	try {
		if (app) {
			optionsArr = await loadAppOptions(testDirectory, outputDirectory);
		} else {
			const options = await prepareOptions(
				require(path.join(testDirectory, "webpack.config.js")),
				{ testPath: outputDirectory }
			);
			optionsArr = Array.isArray(options) ? [...options] : [options];
			for (const [index, options] of optionsArr.entries()) {
				applyDefaults(options, index, testDirectory, outputDirectory);
			}
		}
	} catch (err) {
		result.noOutput = `config: ${/** @type {Error} */ (err).message}`;
		return result;
	}

	/** @type {Compiler | MultiCompiler | undefined} */
	let compiler;
	// `emit` does not run for a compilation whose errors stopped it (production
	// defaults `optimization.emitOnErrors` to false), so it ships no bytes.
	// Kept with the compiler prefix each one is reported under.
	/** @type {Map<Compilation, string>} */
	const emitted = new Map();
	try {
		/** @type {Compiler | MultiCompiler} */
		let activeCompiler;
		// one config builds a compiler, several a multi compiler
		if (optionsArr.length === 1) {
			activeCompiler = webpack(optionsArr[0]);
		} else {
			activeCompiler = webpack(optionsArr);
		}
		compiler = activeCompiler;
		const compilers =
			"compilers" in activeCompiler
				? activeCompiler.compilers
				: [activeCompiler];

		const prefixes = codeSizeReportPrefixes(
			compilers.map((child) => child.name)
		);
		// Measured on `emit`, per compiler: the output directory holds what the compilers
		// of one case wrote over each other, and once the build is over the asset sources
		// have been replaced by `SizeOnlySource`.
		for (const [index, child] of compilers.entries()) {
			const prefix = prefixes[index];
			const key = prefix.slice(0, -1);
			// Null until the compiler emits, so one whose build fails is reported
			// as emitting nothing rather than missing from the case.
			if (compilers.length > 1) result.compilers[key] = null;
			child.hooks.emit.tap("CodeSizeMeasure", (compilation) => {
				emitted.set(compilation, prefix);
				if (compilers.length > 1) result.compilers[key] = createMetrics();
				for (const asset of compilation.getAssets()) {
					const buffer = asset.source.buffer();
					if (MACHINE_VALUES.some((value) => buffer.includes(value))) {
						machineValueAssets.push(`${caseId}: ${prefix}${asset.name}`);
					}
					const metrics = measureAsset(buffer);
					const name = `${prefix}${normalizeAssetName(asset.name, asset.info)}`;
					// Two hashed assets can normalize to one name; report them as one.
					const existing = result.assets[name];
					result.assets[name] = existing
						? addMetrics(existing, metrics)
						: metrics;
					addMetrics(result.metrics, metrics);
					const compilerMetrics = result.compilers[key];
					if (compilerMetrics) addMetrics(compilerMetrics, metrics);
				}
			});
		}

		const stats = /** @type {Stats | MultiStats} */ (
			await new Promise((resolve, reject) => {
				/**
				 * @param {(Error | null)=} err error
				 * @param {(Stats | MultiStats)=} stats stats
				 * @returns {void}
				 */
				const done = (err, stats) => {
					if (err) return reject(err);
					resolve(/** @type {Stats | MultiStats} */ (stats));
				};
				activeCompiler.run(done);
			})
		);

		const compilations =
			"stats" in stats
				? stats.stats.map((stats) => stats.compilation)
				: [stats.compilation];
		for (const compilation of compilations) {
			result.errors += compilation.errors.length;
		}
		/** @type {string[]} */
		const digests = [];
		for (const [compilation, prefix] of emitted) {
			Object.assign(result.runtimes, collectRuntimes([compilation], prefix));
			collectInput(compilation, result.input, digests);
		}
		result.input.digest = combineDigests(digests);
		if (emitted.size === 0) {
			result.noOutput = `build: ${result.errors} error(s), nothing emitted`;
		}
	} catch (err) {
		result.noOutput = `build: ${/** @type {Error} */ (err).message}`;
		result.assets = {};
		result.input = createInput();
		result.runtimes = {};
		result.compilers = {};
		result.metrics = createMetrics();
	} finally {
		// Also on the error path: an unclosed compiler holds its caches for the
		// rest of the worker's life, and a case that set a fixture up has to be
		// given the chance to remove it again.
		if (compiler) await closeCompiler(compiler);
		if (testConfig.afterExecute) {
			try {
				testConfig.afterExecute(optionsArr[0]);
			} catch (_err) {
				// Best effort: the hook runs after the bundle was executed in the jest
				// suite, and several inspect what executing it produced. Only its
				// teardown half is wanted here.
			}
		}
	}

	return result;
};

/**
 * @param {number} bytes bytes
 * @returns {string} human readable size
 */
const formatBytes = (bytes) => {
	const sign = bytes < 0 ? "-" : "";
	let value = Math.abs(bytes);
	let unit = 0;
	while (value >= 1024 && unit < UNITS.length - 1) {
		value /= 1024;
		unit++;
	}
	return `${sign}${unit === 0 ? value : value.toFixed(2)} ${UNITS[unit]}`;
};

/**
 * @param {number} bytes bytes
 * @returns {string} human readable size, signed
 */
const formatDelta = (bytes) => `${bytes > 0 ? "+" : ""}${formatBytes(bytes)}`;

/**
 * @param {number} before baseline bytes
 * @param {number} after current bytes
 * @returns {string} signed percentage, or a word when there is nothing to divide by
 */
const formatPercent = (before, after) => {
	if (before === after) return "—";
	if (before === 0) return "new";
	if (after === 0) return "gone";
	const percent = ((after - before) / before) * 100;
	return `${percent > 0 ? "+" : ""}${percent.toFixed(2)}%`;
};

/**
 * Growth is red, a shrink green. No arrow emoji carries a color, so the disc
 * says which way it went and the arrow says it in shape too.
 * @param {number} delta byte delta
 * @returns {string} marker for that direction
 */
const changeMarker = (delta) =>
	delta > 0 ? "🔴 ↑" : delta < 0 ? "🟢 ↓" : "🔀";

/**
 * A new asset did not grow, it was created: there is no before to be red about,
 * so it reads gray and says so, apart from the assets that changed.
 */
const ADDED_MARKER = "⚪ added";

/**
 * @param {string[]} parts sentence fragments
 * @returns {string} them read as a list
 */
const joinList = (parts) =>
	parts.length < 2
		? parts.join("")
		: `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;

/**
 * @param {Record<string, Metrics>} before baseline entries
 * @param {Record<string, Metrics>} after current entries
 * @returns {Change[]} changed entries, largest raw delta first
 */
const compareMetrics = (before, after) => {
	/** @type {Change[]} */
	const changes = [];
	for (const name of new Set([...Object.keys(before), ...Object.keys(after)])) {
		const empty = createMetrics();
		const from = before[name] || empty;
		const to = after[name] || empty;
		const delta = createMetrics();
		for (const metric of METRICS) delta[metric] = to[metric] - from[metric];
		if (METRICS.every((metric) => delta[metric] === 0)) continue;
		changes.push({
			name,
			status:
				name in before ? (name in after ? "changed" : "removed") : "added",
			before: from,
			after: to,
			delta
		});
	}
	// Bytes first, then share of the asset: a fixed addition moves every bundle by
	// the same amount, and the small ones are where it costs. Ranked on whichever of
	// raw and gzip moved further, so a re-encoding cheap in raw is not dropped.
	const moved = (/** @type {Change} */ change) =>
		Math.max(Math.abs(change.delta.raw), Math.abs(change.delta.gzip));
	return changes.sort(
		(a, b) =>
			moved(b) - moved(a) ||
			Math.abs(b.delta.raw / (b.before.raw || 1)) -
				Math.abs(a.delta.raw / (a.before.raw || 1))
	);
};

/**
 * Counts how an entry set moved between two runs — the "N changed, N new, N
 * deleted, N unchanged" line, which says at a glance whether a change touched
 * one case or all of them.
 * @template T
 * @param {Record<string, T>} before baseline entries
 * @param {Record<string, T>} after current entries
 * @param {(a: T, b: T) => boolean} equals value comparison
 * @returns {{ changed: number, added: number, removed: number, unchanged: number }} counts
 */
const countChanges = (before, after, equals) => {
	const counts = { changed: 0, added: 0, removed: 0, unchanged: 0 };
	for (const name of new Set([...Object.keys(before), ...Object.keys(after)])) {
		if (!(name in before)) counts.added++;
		else if (!(name in after)) counts.removed++;
		else if (equals(before[name], after[name])) counts.unchanged++;
		else counts.changed++;
	}
	return counts;
};

/**
 * @param {Metrics} a metrics
 * @param {Metrics} b metrics
 * @returns {boolean} true when every metric matches
 */
const sameMetrics = (a, b) =>
	METRICS.every((metric) => a[metric] === b[metric]);

/**
 * @param {Change[]} changes changes in one bucket
 * @param {Metric} metric metric to sum
 * @returns {number} bytes the bucket moved
 */
const sumDelta = (changes, metric) =>
	changes.reduce((sum, change) => sum + change.delta[metric], 0);

/**
 * Splits every asset the two runs disagree about by why it moved. Only the ones
 * whose case source digest is unchanged say anything about webpack — an asset
 * whose case gained a test grows with the test, which is what makes a size
 * report on a test-only pull request read as a regression.
 * @param {Change[]} changes every asset that moved, largest first
 * @param {Record<string, string>} assetCase case each asset key belongs to
 * @param {Set<string>} rebuiltCases cases the two runs handed different source
 * @returns {Buckets} the changes, bucketed
 */
const bucketChanges = (changes, assetCase, rebuiltCases) => {
	const rebuilt = (/** @type {Change} */ change) =>
		rebuiltCases.has(assetCase[change.name]);
	const changed = changes.filter((change) => change.status === "changed");
	return {
		generated: changed.filter((change) => !rebuilt(change)),
		rebuilt: changed.filter(rebuilt),
		added: changes.filter((change) => change.status === "added"),
		removed: changes.filter((change) => change.status === "removed")
	};
};

/**
 * @param {Change[]} changes changes in one bucket
 * @param {Record<string, string>} assetCase case each asset key belongs to
 * @returns {string[]} the cases those assets belong to
 */
const casesOf = (changes, assetCase) => [
	...new Set(changes.map((change) => assetCase[change.name]))
];

/**
 * @param {Report} report report
 * @returns {Record<string, Metrics>} metrics per `<case> <asset>`
 */
const assetMetrics = (report) => {
	/** @type {Record<string, Metrics>} */
	const assets = {};
	for (const [name, result] of Object.entries(report.cases)) {
		for (const [asset, metrics] of Object.entries(result.assets)) {
			assets[`${name} ${asset}`] = metrics;
		}
	}
	return assets;
};

/**
 * The asset keys carry the case name and an asset name that may hold a space of
 * its own, so which case a row belongs to is recorded rather than parsed back
 * out of the key.
 * @param {Report[]} reports every report a key can come from
 * @returns {Record<string, string>} the case each `<case> <asset>` key belongs to
 */
const assetCases = (reports) => {
	/** @type {Record<string, string>} */
	const cases = {};
	for (const report of reports) {
		for (const [name, result] of Object.entries(report.cases)) {
			for (const asset of Object.keys(result.assets)) {
				cases[`${name} ${asset}`] = name;
			}
		}
	}
	return cases;
};

/**
 * @param {Report} report report
 * @returns {Record<string, Input>} input per case
 */
const caseInputs = (report) =>
	Object.fromEntries(
		Object.entries(report.cases).map(([name, result]) => [name, result.input])
	);

/**
 * @param {Report} report report
 * @returns {Record<string, string[]>} runtime module names per `<case> <runtime>`
 */
const runtimeModules = (report) => {
	/** @type {Record<string, string[]>} */
	const runtimes = {};
	for (const [name, result] of Object.entries(report.cases)) {
		for (const [runtime, names] of Object.entries(result.runtimes)) {
			runtimes[`${name} ${runtime}`] = names;
		}
	}
	return runtimes;
};

/**
 * @param {Record<string, string[]>} before baseline runtimes
 * @param {Record<string, string[]>} after current runtimes
 * @returns {RuntimeChange[]} runtimes whose module set moved, most moved first
 */
const compareRuntimes = (before, after) =>
	[...new Set([...Object.keys(before), ...Object.keys(after)])]
		.map((name) => {
			const was = before[name] || [];
			const now = after[name] || [];
			const wasSet = new Set(was);
			const nowSet = new Set(now);
			return {
				name,
				status: /** @type {RuntimeChange["status"]} */ (
					name in before ? (name in after ? "changed" : "removed") : "added"
				),
				before: was.length,
				after: now.length,
				added: now.filter((entry) => !wasSet.has(entry)),
				removed: was.filter((entry) => !nowSet.has(entry))
			};
		})
		.filter((row) => row.added.length > 0 || row.removed.length > 0)
		.sort(
			(a, b) =>
				b.added.length +
					b.removed.length -
					(a.added.length + a.removed.length) || a.name.localeCompare(b.name)
		);

/**
 * One collapsible section per table, so every table carries its own row budget
 * and its own count rather than competing for one.
 * @param {object} section section to render
 * @param {string} section.summary what the section holds
 * @param {string[]} section.header the header row and its alignment row
 * @param {string[]} section.rows body rows, already rendered
 * @param {number} section.columns how many columns the table has
 * @param {number=} section.noteColumn column the truncation note goes in
 * @param {boolean=} section.open whether it renders unfolded
 * @returns {string[]} markdown lines
 */
const formatSection = ({
	summary,
	header,
	rows,
	columns,
	noteColumn = 0,
	open = false
}) => {
	/** @type {string[]} */
	const lines = [
		`<details${open ? " open" : ""}><summary>${summary}</summary>`,
		"",
		...header,
		...rows.slice(0, MAX_ROWS)
	];
	if (rows.length > MAX_ROWS) {
		const cells = Array.from({ length: columns }, () => "");
		cells[noteColumn] =
			`… ${rows.length - MAX_ROWS} more, see the uploaded report`;
		lines.push(`| ${cells.join(" | ")} |`);
	}
	lines.push("", "</details>", "");
	return lines;
};

/**
 * The assets a change moved: they exist in both runs, so before and after are
 * comparable and the delta is the number the report exists for. Unfolded, and
 * kept clear of the assets a new test case brought in — a whole new bundle
 * outweighs every real change, which is what used to bury them.
 * @param {Change[]} changes changed assets, largest raw delta first
 * @param {string} summary what the section holds
 * @param {Record<string, number>=} inputDeltas source bytes the case behind each
 * asset gained, rendered as a column when given — an asset built from more
 * source is expected to be bigger, so the two are only readable side by side
 * @returns {string[]} markdown lines
 */
const formatChangedAssets = (changes, summary, inputDeltas) => {
	if (changes.length === 0) return [];

	const withInput = Boolean(inputDeltas);
	// Raw is what the generator wrote; the rest is what each encoding makes of it
	// — the byte delta is spelled out because the percentage of it varies with
	// bundle size.
	const rows = changes.map((change) => {
		// The arrow reads before the numbers do, so it follows the column that
		// decides: gzip, then raw, then whatever else moved.
		const direction =
			change.delta.gzip ||
			change.delta.raw ||
			COMPRESSED.reduce((sum, metric) => sum + change.delta[metric], 0);
		// Bytes as well as the percentage: on a small asset a real move rounds to
		// `0.00%`, and a percentage is not a thing two rows can be added up over.
		const compressed = COMPRESSED.map((metric) =>
			change.delta[metric] === 0
				? "—"
				: `${formatDelta(change.delta[metric])} (${formatPercent(
						change.before[metric],
						change.after[metric]
					)})`
		).join(" | ");
		const input = inputDeltas
			? ` ${formatDelta(inputDeltas[change.name])} |`
			: "";
		return `| ${changeMarker(direction)} | \`${change.name}\` | ${formatBytes(
			change.before.raw
		)} | ${formatBytes(change.after.raw)} | **${formatDelta(
			change.delta.raw
		)}** (${formatPercent(
			change.before.raw,
			change.after.raw
		)}) | ${compressed} |${input}`;
	});

	return formatSection({
		summary: `${summary}${
			changes.length > MAX_ROWS
				? `, biggest ${MAX_ROWS} by raw or gzip change`
				: ""
		}`,
		header: [
			`| | Asset | Before | After | Change | ${COMPRESSED.map(
				(metric) => METRIC_LABELS[metric]
			).join(" | ")} |${withInput ? " Test edit (per test) |" : ""}`,
			`| :-: | :-- | --: | --: | --: |${COMPRESSED.map(() => " --: |").join(
				""
			)}${withInput ? " --: |" : ""}`
		],
		rows,
		columns: 5 + COMPRESSED.length + (withInput ? 1 : 0),
		noteColumn: 1,
		open: true
	});
};

/**
 * The assets one run has and the other does not — what a pull request adding or
 * deleting test cases produces. Their size is a size, never a delta: there is
 * nothing to compare it against, so it is reported apart and folded away.
 * @param {Change[]} changes added or removed assets
 * @param {"added" | "removed"} status which of the two
 * @returns {string[]} markdown lines
 */
const formatIntroducedAssets = (changes, status) => {
	if (changes.length === 0) return [];

	const added = status === "added";
	const metricsOf = (/** @type {Change} */ change) =>
		added ? change.after : change.before;
	const rows = [...changes]
		.sort((a, b) => metricsOf(b).raw - metricsOf(a).raw)
		.map((change) => {
			const metrics = metricsOf(change);
			return `| ${added ? ADDED_MARKER : "➖"} | \`${change.name}\` | ${formatBytes(
				metrics.raw
			)} | ${COMPRESSED.map((metric) => formatBytes(metrics[metric])).join(
				" | "
			)} |`;
		});

	return formatSection({
		summary: `${changes.length} asset(s) ${
			added ? "this pull request adds" : "this pull request no longer emits"
		}${changes.length > MAX_ROWS ? `, biggest ${MAX_ROWS} by raw size` : ""}`,
		header: [
			`| | Asset | ${METRICS.map((metric) => METRIC_LABELS[metric]).join(" | ")} |`,
			`| :-: | :-- |${METRICS.map(() => " --: |").join("")}`
		],
		rows,
		columns: 2 + METRICS.length,
		noteColumn: 1
	});
};

/**
 * How many runtime modules each runtime carries, and which ones came or went.
 * A count is what a change to `lib/runtime/` moves deterministically, and the
 * names say what moved — the bytes are already in the asset table. Split the
 * same way the assets are: a runtime a new case brought in gained nothing.
 * @param {Report} report current report
 * @param {Report} baseline baseline report
 * @returns {string[]} markdown lines
 */
const formatRuntimes = (report, baseline) => {
	const rows = compareRuntimes(
		runtimeModules(baseline),
		runtimeModules(report)
	);
	const changed = rows.filter((row) => row.status === "changed");
	const introduced = rows.filter((row) => row.status !== "changed");

	if (rows.length === 0) {
		return ["No runtime gained or lost a runtime module.", ""];
	}

	const list = (/** @type {string[]} */ names) =>
		names.length === 0 ? "—" : names.map((name) => `\`${name}\``).join(", ");

	/** @type {string[]} */
	const lines = [];
	if (changed.length > 0) {
		lines.push(
			...formatSection({
				summary: `${
					changed.length
				} runtime(s) changed which runtime modules they carry${
					changed.length > MAX_ROWS
						? `, biggest ${MAX_ROWS} by number moved`
						: ""
				}`,
				header: [
					"| | Runtime | Modules | Added | Removed |",
					"| :-: | :-- | --: | :-- | :-- |"
				],
				rows: changed.map(
					(row) =>
						`| ${changeMarker(row.after - row.before)} | \`${row.name}\` | ${
							row.before === row.after
								? row.after
								: `${row.before} → ${row.after}`
						} | ${list(row.added)} | ${list(row.removed)} |`
				),
				columns: 5,
				noteColumn: 1,
				open: true
			})
		);
	} else {
		lines.push(
			"No runtime that both runs build changed which runtime modules it carries.",
			""
		);
	}

	if (introduced.length > 0) {
		lines.push(
			...formatSection({
				summary: `${introduced.length} runtime(s) this pull request adds or no longer builds`,
				header: ["| | Runtime | Modules |", "| :-: | :-- | --: |"],
				rows: introduced.map(
					(row) =>
						`| ${row.status === "added" ? "➕" : "➖"} | \`${row.name}\` | ${
							row.status === "added" ? row.after : `${row.before} (gone)`
						} |`
				),
				columns: 3,
				noteColumn: 1
			})
		);
	}

	return lines;
};

/**
 * With no baseline there is nothing to diff, so rank what the suite emits —
 * which is the other question worth asking of an asset: what is the big one.
 * @param {Report} report current report
 * @returns {string[]} markdown lines
 */
const formatBiggestAssets = (report) => {
	const assets = Object.entries(assetMetrics(report)).sort(
		(a, b) => b[1].raw - a[1].raw
	);
	if (assets.length === 0) return [];

	return formatSection({
		summary: `${assets.length} asset(s) emitted${
			assets.length > MAX_ROWS ? `, biggest ${MAX_ROWS} by raw size` : ""
		}`,
		header: [
			`| Asset | ${METRICS.map((metric) => METRIC_LABELS[metric]).join(" | ")} |`,
			`| :-- |${METRICS.map(() => " --: |").join("")}`
		],
		rows: assets.map(
			([name, metrics]) =>
				`| \`${name}\` | ${METRICS.map((metric) =>
					formatBytes(metrics[metric])
				).join(" | ")} |`
		),
		columns: 1 + METRICS.length
	});
};

/**
 * The rows of the sample apps table: one per app, or per compiler of a
 * multi-compiler app, whose total would add up bundles no user downloads together.
 * @param {Report} report report to read
 * @returns {Map<string, Metrics | null>} metrics per row label, null for an app
 * that emitted nothing
 */
const appRows = (report) => {
	/** @type {Map<string, Metrics | null>} */
	const rows = new Map();
	for (const name of Object.keys(report.cases)) {
		if (!name.startsWith(`${APP_CATEGORY}/`)) continue;
		const result = report.cases[name];
		const app = `\`${name.slice(APP_CATEGORY.length + 1)}\``;
		if (result.noOutput) {
			rows.set(app, null);
			continue;
		}
		const compilers = Object.keys(result.compilers || {}).sort();
		if (compilers.length === 0) rows.set(app, result.metrics);
		for (const compiler of compilers) {
			rows.set(`${app} ${compiler}`, result.compilers[compiler]);
		}
	}
	return rows;
};

/**
 * One row per sample application, summed over every asset it emits: the whole
 * download, which per-asset rows hide once code moves between chunks. Against a
 * baseline only new, changed and deleted rows are open; unchanged ones fold away.
 * @param {Report} report current report
 * @param {Report=} baseline baseline report
 * @returns {string[]} markdown lines
 */
const formatApps = (report, baseline) => {
	const current = appRows(report);
	/** @type {Map<string, Metrics | null>} */
	const previous = baseline ? appRows(baseline) : new Map();
	if (current.size === 0 && previous.size === 0) return [];

	if (!baseline) {
		return [
			"### Sample apps",
			"",
			"| App | Gzip | Raw |",
			"| :-- | --: | --: |",
			...Array.from(current, ([label, metrics]) =>
				metrics
					? `| ${label} | ${formatBytes(metrics.gzip)} | ${formatBytes(metrics.raw)} |`
					: `| ${label} | emitted nothing |`
			),
			""
		];
	}

	/**
	 * @param {number | undefined} before baseline bytes, none when the row is new
	 * @param {number} after current bytes
	 * @returns {string} the change cell
	 */
	const change = (before, after) =>
		before === undefined
			? ADDED_MARKER
			: after === before
				? "—"
				: `${changeMarker(after - before)} ${formatDelta(
						after - before
					)} (${formatPercent(before, after)})`;
	/**
	 * @param {string} label app, and compiler of a multi-compiler app
	 * @param {Metrics} after current metrics
	 * @param {Metrics | null | undefined} before baseline metrics, none when new
	 * @returns {string} the row
	 */
	const row = (label, after, before) =>
		`| ${label} | ${formatBytes(after.gzip)} | ${change(
			before ? before.gzip : undefined,
			after.gzip
		)} | ${formatBytes(after.raw)} | ${change(
			before ? before.raw : undefined,
			after.raw
		)} |`;

	/** @type {string[]} */
	const moved = [];
	/** @type {string[]} */
	const unchanged = [];
	for (const [label, after] of current) {
		const before = previous.get(label);
		if (!after) {
			(before === null ? unchanged : moved).push(
				`| ${label} | emitted nothing | | | |`
			);
		} else if (
			before &&
			before.gzip === after.gzip &&
			before.raw === after.raw
		) {
			unchanged.push(row(label, after, before));
		} else {
			moved.push(row(label, after, before));
		}
	}
	for (const [label, before] of previous) {
		if (!current.has(label)) {
			moved.push(
				before
					? `| ${label} | — | ➖ deleted (${formatBytes(before.gzip)}) | — | ➖ deleted (${formatBytes(before.raw)}) |`
					: `| ${label} | — | ➖ deleted | — | ➖ deleted |`
			);
		}
	}

	const header = [
		"| App | Gzip | Gzip change | Raw | Raw change |",
		"| :-- | --: | --: | --: | --: |"
	];
	return [
		"### Sample apps",
		"",
		...(moved.length > 0
			? [...header, ...moved]
			: ["No sample app changed size."]),
		"",
		...(unchanged.length > 0
			? [
					`<details><summary>${unchanged.length} unchanged app(s)</summary>`,
					"",
					...header,
					...unchanged,
					"",
					"</details>",
					""
				]
			: [])
	];
};

/**
 * The verdict sentence: what a reviewer reads before anything else, so it leads
 * with the assets webpack builds from unchanged source — the only ones whose
 * delta is webpack's doing — and says how much of the rest is the pull request
 * having edited the cases themselves.
 * @param {Buckets} buckets every asset that moved, by why it moved
 * @returns {string} one sentence
 */
const formatVerdict = ({ generated, rebuilt, added, removed }) => {
	/** @type {string[]} */
	const parts = [];
	if (generated.length > 0) {
		parts.push(
			`**changes the size of ${generated.length} asset(s) whose tests it leaves untouched**`
		);
	}
	if (rebuilt.length > 0) {
		parts.push(`moves ${rebuilt.length} asset(s) whose tests it edits too`);
	}
	if (added.length > 0) parts.push(`adds ${added.length} new asset(s)`);
	if (removed.length > 0) parts.push(`deletes ${removed.length} asset(s)`);
	return parts.length === 0
		? "Merging this pull request will **not change** the code webpack generates."
		: `Merging this pull request ${joinList(parts)}.`;
};

/**
 * @param {Report} report current report
 * @param {Report=} baseline baseline report
 * @param {string=} noBaselineReason why there is nothing to compare against
 * @returns {string} markdown summary
 */
const formatMarkdown = (report, baseline, noBaselineReason) => {
	/** @type {string[]} */
	const lines = [
		// Lets the workflow find its own comment and update it in place instead of
		// posting a new one on every push.
		COMMENT_MARKER,
		"## Generated code size",
		""
	];

	const built = `Built \`test/configCases\` with the defaults a user gets, and the apps in \`test/sizeCoreReports\` (\`apps/\`): ${
		report.meta.cases
	} test(s), ${report.meta.assets} asset(s)${
		report.meta.withoutOutput > 0
			? `, ${report.meta.withoutOutput} emitted nothing`
			: ""
	}.`;

	if (!baseline) {
		lines.push(
			built,
			"",
			`${noBaselineReason}, so there is nothing to compare against yet.`,
			"",
			...formatApps(report),
			...formatBiggestAssets(report)
		);
		return `${lines.join("\n")}\n`;
	}

	const changes = compareMetrics(assetMetrics(baseline), assetMetrics(report));
	const assetCase = assetCases([baseline, report]);
	const inputs = codeSizeInputChanges(caseInputs(baseline), caseInputs(report));
	const buckets = bucketChanges(changes, assetCase, inputs.cases);
	const { generated, rebuilt, added, removed } = buckets;
	const counts = countChanges(
		assetMetrics(baseline),
		assetMetrics(report),
		sameMetrics
	);

	// The bytes of source the cases behind the rebuilt assets gained: what their
	// output delta has to be read against.
	const inputDeltas = Object.fromEntries(
		[...inputs.cases].map((name) => [
			name,
			report.cases[name].input.bytes - baseline.cases[name].input.bytes
		])
	);
	const rebuiltInput = casesOf(rebuilt, assetCase).reduce(
		(sum, name) => sum + inputDeltas[name],
		0
	);
	const rebuiltInputDeltas = Object.fromEntries(
		rebuilt.map((change) => [change.name, inputDeltas[assetCase[change.name]]])
	);

	const rows = [
		{
			label: "Changed, test untouched",
			cases: casesOf(generated, assetCase).length,
			assets: generated.length,
			gzip: sumDelta(generated, "gzip"),
			raw: sumDelta(generated, "raw"),
			input: 0,
			delta: true,
			added: false
		},
		{
			label: "Changed, test edited",
			cases: casesOf(rebuilt, assetCase).length,
			assets: rebuilt.length,
			gzip: sumDelta(rebuilt, "gzip"),
			raw: sumDelta(rebuilt, "raw"),
			input: rebuiltInput,
			delta: true,
			added: false
		},
		{
			label: "New",
			cases: casesOf(added, assetCase).length,
			assets: added.length,
			gzip: sumDelta(added, "gzip"),
			raw: sumDelta(added, "raw"),
			input: 0,
			delta: false,
			added: true
		},
		{
			label: "Deleted",
			cases: casesOf(removed, assetCase).length,
			assets: removed.length,
			gzip: sumDelta(removed, "gzip"),
			raw: sumDelta(removed, "raw"),
			input: 0,
			delta: false,
			added: false
		},
		{
			label: "Unchanged",
			cases: undefined,
			assets: counts.unchanged,
			gzip: 0,
			raw: 0,
			input: 0,
			delta: false,
			added: false
		}
	];
	const repositoryUrl = readRepositoryUrl();
	// The base is the commit the baseline report was produced at, which is what
	// the numbers below are a delta against — the `main` commit the measured
	// merge ref carries is named only when the two differ, by the drift note.
	const named = (/** @type {Report} */ report) =>
		codeSizeCommitLink(report.meta.commit, repositoryUrl);
	const drift = codeSizeBaselineDrift(
		baseline.meta.commit,
		report.meta.base,
		repositoryUrl
	);

	// How many moved and by how much, then the biggest movers — before any
	// collapsed section, so the whole verdict is readable without unfolding one.
	lines.push(
		`Comparing base (${named(baseline)}) to head (${named(report)}). ${formatVerdict(
			buckets
		)}`,
		"",
		...(drift ? [drift, ""] : []),
		"| What moved | Tests | Assets | Gzip | Raw | Test edit |",
		"| :-- | --: | --: | --: | --: | --: |"
	);
	for (const {
		label,
		cases,
		assets,
		gzip,
		raw,
		input,
		delta,
		added: created
	} of rows) {
		const bytes = (/** @type {number} */ value) =>
			value === 0
				? "—"
				: `${
						delta
							? `${changeMarker(value)} `
							: created
								? `${ADDED_MARKER} `
								: ""
					}${formatDelta(value)}`;
		lines.push(
			`| ${label} | ${cases === undefined ? "—" : cases} | ${assets} | ${bytes(
				gzip
			)} | ${bytes(raw)} | ${bytes(input)} |`
		);
	}
	lines.push(
		"",
		"**Read `Changed, test untouched` first**: the test is byte-identical on both sides, so webpack generated the difference. `Changed, test edited` moved partly because the test did — `Test edit` is how many bytes the test gained, and a bundle that grew by less is not a regression. `New` and `Deleted` are whole files, not deltas — a new asset was created, not grown, so it reads gray (⚪ added) — and adding tests cannot bury a real change. Gzip decides, because that is what users download; raw is the tiebreak, and brotli and zstd are per asset below.",
		""
	);

	lines.push(...formatApps(report, baseline));

	// One row per emitted file, so a minifier change reads as the files it shrank.
	// Unchanged-source assets first, then rebuilt ones, then new and deleted.
	if (changes.length === 0) {
		lines.push("No asset changed size.", "");
	} else {
		if (generated.length === 0 && rebuilt.length === 0) {
			lines.push(
				"No asset that both runs emit changed size — everything below is new or deleted.",
				""
			);
		} else if (generated.length === 0) {
			lines.push(
				"No asset with an untouched test changed size — every change below comes with a test this pull request edited.",
				""
			);
		}
		lines.push(
			...formatChangedAssets(
				generated,
				`${generated.length} asset(s) changed size, test untouched`
			),
			...formatChangedAssets(
				rebuilt,
				`${rebuilt.length} asset(s) changed size, test edited`,
				rebuiltInputDeltas
			),
			...formatIntroducedAssets(added, "added"),
			...formatIntroducedAssets(removed, "removed")
		);
	}

	// A case that stops emitting contributes no bytes, which would otherwise read
	// as an improvement. Reported so the delta is explained, not as a failure.
	const stopped = Object.keys(report.cases).filter(
		(name) =>
			report.cases[name].noOutput &&
			baseline.cases[name] &&
			!baseline.cases[name].noOutput
	);
	if (stopped.length > 0) {
		lines.push(
			"> [!NOTE]",
			`> ${
				stopped.length
			} test(s) emitted in the baseline and emit nothing here, so part of the delta is theirs: ${stopped
				.map((name) => `\`${name}\``)
				.join(", ")}`,
			""
		);
	}

	lines.push(...formatRuntimes(report, baseline), built);

	return `${lines.join("\n")}\n`;
};

/** @type {Set<string>} */
const OPTIONS = new Set([
	"output",
	"baseline",
	"summary",
	"filter",
	"negative-filter",
	"machine-values"
]);

/**
 * @param {string[]} argv process arguments
 * @returns {Record<string, string>} parsed `--name value` flags
 */
const parseArgs = (argv) => {
	// A fixed key set with no prototype: an unknown `--flag` is a typo worth
	// reporting, and a key like `--__proto__` never reaches an assignment.
	/** @type {Record<string, string>} */
	const args = Object.create(null);
	for (let i = 0; i < argv.length; i++) {
		if (!argv[i].startsWith("--")) continue;
		const key = argv[i].slice(2);
		if (!OPTIONS.has(key)) throw new Error(`Unknown option --${key}`);
		if (!argv[i + 1]) throw new Error(`Option --${key} needs a value`);
		args[key] = argv[++i];
	}
	return args;
};

/**
 * @param {RegExp=} filter positive filter
 * @param {RegExp=} negativeFilter negative filter
 * @returns {Case[]} cases to measure
 */
const discoverCases = (filter, negativeFilter) => {
	/** @type {Case[]} */
	const cases = [];

	for (const category of fs.readdirSync(casesPath).sort()) {
		if (!fs.statSync(path.join(casesPath, category)).isDirectory()) continue;

		for (const name of fs.readdirSync(path.join(casesPath, category)).sort()) {
			const testDirectory = path.join(casesPath, category, name);
			if (
				name.startsWith("_") ||
				!fs.existsSync(path.join(testDirectory, "webpack.config.js"))
			) {
				continue;
			}

			const id = `${category}/${name}`;
			if (filter && !filter.test(id)) continue;
			if (negativeFilter && negativeFilter.test(id)) continue;

			const filterPath = path.join(testDirectory, "test.filter.js");
			if (
				fs.existsSync(filterPath) &&
				!require(filterPath)({ name: "CodeSizeTestCases" })
			) {
				continue;
			}

			cases.push({ category, name, id, directory: testDirectory });
		}
	}

	for (const name of fs.readdirSync(appsPath).sort()) {
		const directory = path.join(appsPath, name);
		if (name.startsWith("_") || !fs.statSync(directory).isDirectory()) {
			continue;
		}
		const id = `${APP_CATEGORY}/${name}`;
		if (filter && !filter.test(id)) continue;
		if (negativeFilter && negativeFilter.test(id)) continue;
		cases.push({ category: APP_CATEGORY, name, id, directory });
	}

	return cases;
};

/**
 * @param {string} file path to a stored report
 * @returns {{ report?: Report, reason?: string }} the report, or why it cannot be
 * compared against — which the summary states, so a skipped comparison is not
 * mistaken for a missing upload
 */
const readBaseline = (file) => {
	if (!fs.existsSync(file)) {
		return { reason: "No baseline report was found for `main`" };
	}
	/** @type {Report} */
	const report = JSON.parse(fs.readFileSync(file, "utf8"));
	if (report.version !== REPORT_VERSION) {
		return {
			reason: `The baseline report for \`main\` is format version ${report.version} and this run produces ${REPORT_VERSION}`
		};
	}
	return { report };
};

const run = async () => {
	if (typeof zlib.zstdCompressSync !== "function") {
		throw new Error(
			`Measuring code size needs zstd support in zlib (Node.js >= 22.15), got ${process.version}`
		);
	}

	const args = parseArgs(process.argv.slice(2));
	const filter = args.filter || process.env.FILTER;
	const negativeFilter = args["negative-filter"] || process.env.NEGATIVE_FILTER;
	const cases = discoverCases(
		filter ? new RegExp(filter) : undefined,
		negativeFilter ? new RegExp(negativeFilter) : undefined
	);

	if (cases.length === 0) throw new Error("No case matched the filter");

	fs.rmSync(outputBaseDir, { recursive: true, force: true });
	// Outside jest, so the globalSetup that writes them for the test suites is
	// not what puts the `ecmaVersion` cases' browserslist packages in place.
	browserslistConfigPackages.create();
	// nor what serves the `http-url` cases' fetches
	await httpUrlServers.start();
	console.log(`Measuring ${cases.length} case(s)…`);

	/** @type {Record<string, CaseResult>} */
	const results = {};
	const started = Date.now();

	// One process, one case at a time. Cases within a category run in order, so a
	// `1-use-*` case still consumes what its `0-create-*` sibling wrote, and a worker
	// pool measured at about a third of the wall clock — not enough to buy it.
	for (const [index, testCase] of cases.entries()) {
		try {
			results[testCase.id] = await measureCase(testCase);
		} catch (err) {
			results[testCase.id] = {
				metrics: createMetrics(),
				assets: {},
				input: createInput(),
				runtimes: {},
				compilers: {},
				errors: 0,
				noOutput: `harness: ${/** @type {Error} */ (err).message}`
			};
		}
		if ((index + 1) % 100 === 0 || index + 1 === cases.length) {
			console.log(
				`  ${index + 1}/${cases.length} case(s) in ${Math.round(
					(Date.now() - started) / 1000
				)}s`
			);
		}
	}

	browserslistConfigPackages.remove();
	httpUrlServers.stop();

	const totals = createMetrics();
	/** @type {Record<string, CaseResult>} */
	const sorted = {};
	let assets = 0;
	let withoutOutput = 0;
	for (const name of Object.keys(results).sort()) {
		sorted[name] = results[name];
		addMetrics(totals, results[name].metrics);
		assets += Object.keys(results[name].assets).length;
		if (results[name].noOutput) withoutOutput++;
	}

	/** @type {Report} */
	const report = {
		version: REPORT_VERSION,
		meta: {
			commit: process.env.CODE_SIZE_COMMIT || readCommit(),
			base: process.env.CODE_SIZE_BASE_COMMIT || undefined,
			node: process.version,
			cases: cases.length,
			assets,
			withoutOutput
		},
		totals,
		cases: sorted
	};

	const outputFile = path.resolve(
		rootPath,
		args.output || path.join("test", "js", "code-size-report.json")
	);
	fs.mkdirSync(path.dirname(outputFile), { recursive: true });
	fs.writeFileSync(outputFile, `${JSON.stringify(report, null, 2)}\n`);

	if (withoutOutput > 0) {
		// Informational: most of these are cases whose expected result *is* a
		// build error. Nothing here fails the run.
		console.log(`\n${withoutOutput} case(s) emitted nothing:`);
		for (const [id, result] of Object.entries(sorted)) {
			if (result.noOutput) console.log(`  ${id}: ${result.noOutput}`);
		}
	}
	console.log(`\nReport written to ${path.relative(rootPath, outputFile)}`);

	if (machineValueAssets.length > 0) {
		console.log(
			`\n${machineValueAssets.length} asset(s) hold the Node.js or V8 version that built them:`
		);
		for (const asset of machineValueAssets) console.log(`  ${asset}`);
	}
	if (args["machine-values"]) {
		fs.writeFileSync(
			path.resolve(rootPath, args["machine-values"]),
			machineValueAssets.map((asset) => `${asset}\n`).join("")
		);
	}

	const baseline = args.baseline
		? readBaseline(path.resolve(rootPath, args.baseline))
		: { reason: "No baseline report was given" };
	const summary = formatMarkdown(report, baseline.report, baseline.reason);
	console.log(`\n${summary}`);
	if (args.summary) {
		fs.appendFileSync(path.resolve(rootPath, args.summary), summary);
	}
};

/**
 * @returns {string | undefined} repository the run measured, when CI names one
 */
const readRepositoryUrl = () => {
	const repository = process.env.GITHUB_REPOSITORY;
	if (!repository) return undefined;
	return `${process.env.GITHUB_SERVER_URL || "https://github.com"}/${repository}`;
};

/**
 * @returns {string | undefined} commit the working tree is at
 */
const readCommit = () => {
	try {
		return execFileSync("git", ["rev-parse", "HEAD"], {
			cwd: rootPath,
			encoding: "utf8"
		}).trim();
	} catch (_err) {
		return undefined;
	}
};

run().catch((err) => {
	console.error(err);
	process.exitCode = 1;
});
