"use strict";

const { spawnSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const MOCK_WEBPACK = path.resolve(
	__dirname,
	"helpers/webpack-cli/mock-webpack.js"
);

const CLI = path.resolve(
	path.dirname(require.resolve("webpack-cli/package.json")),
	require("webpack-cli/package.json").bin["webpack-cli"]
);

// webpack-cli requires a newer Node than webpack itself, so skip on Node versions
// it does not support (derived from webpack-cli's own `engines` field).
const [reqMajor, reqMinor = 0, reqPatch = 0] = /** @type {RegExpMatchArray} */ (
	require("webpack-cli/package.json").engines.node.match(/\d+(?:\.\d+)*/)
)[0]
	.split(".")
	.map(Number);

const [major, minor, patch] = process.versions.node.split(".").map(Number);
const supportsWebpackCli =
	major !== reqMajor
		? major > reqMajor
		: minor !== reqMinor
			? minor > reqMinor
			: patch >= reqPatch;

// Shape captured by mock-webpack: the mock schema's synthetic flags plus the
// `name`/`mode` the defineConfig fixtures set. `pattern` is a RegExp serialized
// to a plain marker by the JSON round-trip.
/**
 * @typedef {object} CapturedConfig
 * @property {string=} name
 * @property {string=} mode
 * @property {boolean=} flag
 * @property {number=} count
 * @property {string=} output
 * @property {{ source: string, flags: string }=} pattern
 * @property {("info" | "warn")=} level
 * @property {string[]=} list
 * @property {boolean=} boolConst
 * @property {number=} numConst
 * @property {string=} whenProd
 * @property {boolean=} whenDev
 */

/**
 * Runs webpack-cli in its own process against a mock webpack module injected via
 * the documented `WEBPACK_PACKAGE` env var: it is an ES module, which jest can't
 * load on every runtime this suite runs on.
 * @param {string[]} args args
 * @returns {{ config: CapturedConfig, exitCode: number | null, errors: string }} result
 */
const run = (args) => {
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), "wp-cli-"));
	const capture = path.join(dir, "config.json");
	try {
		const { error, status, stderr } = spawnSync(
			process.execPath,
			[CLI, "build", ...args],
			{
				encoding: "utf8",
				env: {
					...process.env,
					WEBPACK_PACKAGE: MOCK_WEBPACK,
					WEBPACK_CLI_TEST_CAPTURE: capture
				}
			}
		);
		if (error) throw error;
		const config = /** @type {CapturedConfig} */ (
			fs.existsSync(capture)
				? JSON.parse(fs.readFileSync(capture, "utf8"))
				: undefined
		);
		// A run that captured nothing and wasn't refused says why only on stderr.
		if (config === undefined && status !== 2) throw new Error(stderr);
		return { config, exitCode: status, errors: stderr };
	} finally {
		fs.rmSync(dir, { recursive: true, force: true });
	}
};

describe("WebpackCLI integration", () => {
	// webpack-cli requires a newer Node than webpack itself; skip on older versions.
	if (!supportsWebpackCli) {
		// eslint-disable-next-line jest/no-disabled-tests
		it.skip("requires a Node version supported by webpack-cli", () => {});

		return;
	}

	it("parses every cli argument type into the webpack config", () => {
		const { config } = run([
			"--flag",
			"--count",
			"42",
			"--name",
			"hello",
			"--output",
			"rel/p",
			"--pattern",
			"/ab?c/i",
			"--level",
			"warn",
			"--list",
			"a",
			"--list",
			"b",
			"--mode",
			"production"
		]);
		expect(config.flag).toBe(true); // boolean
		expect(config.count).toBe(42); // number
		expect(config.name).toBe("hello"); // string
		expect(config.output).toBe(path.resolve("rel/p")); // path
		expect(config.pattern).toEqual({ source: "ab?c", flags: "i" }); // RegExp
		expect(config.level).toBe("warn"); // enum
		expect(config.list).toEqual(["a", "b"]); // array (multiple)
		expect(config.mode).toBe("production"); // const
	});

	it("resets an array via the reset flag", () => {
		const { config } = run(["--list-reset"]);
		expect(config.list).toEqual([]);
	});

	it("collects multiple values for a multiple flag", () => {
		const { config } = run(["--list", "a", "--list", "b", "--list", "c"]);
		expect(config.list).toEqual(["a", "b", "c"]);
	});

	it("negates a boolean flag via --no-flag", () => {
		const { config } = run(["--no-flag"]);
		expect(config.flag).toBe(false);
	});

	it("accepts the other allowed enum value", () => {
		const { config } = run(["--level", "info"]);
		expect(config.level).toBe("info");
	});

	it("treats a boolean `const` as a boolean flag", () => {
		const { config } = run(["--bool-const"]);
		expect(config.boolConst).toBe(true);
	});

	it("accepts a numeric `const` and rejects other numbers", () => {
		const ok = run(["--num-const", "5"]);
		expect(ok.config.numConst).toBe(5);

		const bad = run(["--num-const", "6"]);
		expect(bad.exitCode).toBe(2);
		expect(bad.errors).toMatch(
			/Invalid value '6' for the '--num-const' option/
		);
		expect(bad.errors).toMatch(/Expected: '5'/);
	});

	it("registers flags from both branches of an if/then/else schema", () => {
		const { config } = run(["--when-prod", "hello", "--when-dev"]);
		expect(config.whenProd).toBe("hello"); // from `then`
		expect(config.whenDev).toBe(true); // from `else`
	});

	it("rejects an enum value outside the allowed set", () => {
		const { exitCode, errors } = run(["--level", "nope"]);
		expect(exitCode).toBe(2);
		expect(errors).toMatch(/Invalid value 'nope' for the '--level' option/);
		expect(errors).toMatch(/Expected: 'info \| warn'/);
	});

	it("rejects a value other than the `const`", () => {
		const { exitCode, errors } = run(["--mode", "development"]);
		expect(exitCode).toBe(2);
		expect(errors).toMatch(
			/Invalid value 'development' for the '--mode' option/
		);
		expect(errors).toMatch(/Expected: 'production'/);
	});

	// `webpack.defineConfig` is a runtime identity; the user config requires the
	// real webpack while the CLI builds against the mock, so the capture proves
	// every config shape is loaded and resolved end-to-end through webpack-cli.
	const CONFIG = path.resolve(__dirname, "helpers/webpack-cli/define-config");

	/**
	 * @param {string} file fixture file name in the define-config directory
	 * @param {string[]=} args extra cli args prepended before --config
	 * @returns {CapturedConfig} the single resolved config
	 */
	const loadConfig = (file, args = []) =>
		run([...args, "--config", path.join(CONFIG, file)]).config;

	/**
	 * @param {string} file fixture file name in the define-config directory
	 * @param {string[]=} args extra cli args prepended before --config
	 * @returns {CapturedConfig[]} the resolved multi-compiler config
	 */
	const loadMultiConfig = (file, args) =>
		// a multi config's capture holds the array of its configs
		/** @type {CapturedConfig[]} */ (
			/** @type {CapturedConfig | CapturedConfig[]} */ (loadConfig(file, args))
		);

	it("loads a defineConfig object configuration", () => {
		const config = loadConfig("object.js");
		expect(config.name).toBe("object");
	});

	it("loads a defineConfig multi-compiler configuration", () => {
		const config = loadMultiConfig("multi.js");
		expect(config.map((c) => c.name)).toEqual(["first", "second"]);
	});

	it("loads a defineConfig function configuration", () => {
		const config = loadConfig("function.js");
		expect(config.name).toBe("function");
	});

	it("loads a defineConfig function returning an array", () => {
		const config = loadMultiConfig("function-multi.js");
		expect(config.map((c) => c.name)).toEqual(["first", "second"]);
	});

	it("loads a defineConfig async function configuration", () => {
		const config = loadConfig("async-function.js");
		expect(config.name).toBe("async-function");
	});

	it("loads a defineConfig array of functions configuration", () => {
		const config = loadMultiConfig("array-functions.js");
		expect(config.map((c) => c.name)).toEqual(["first", "second"]);
	});

	it("loads a defineConfig promise configuration", () => {
		const config = loadConfig("promise.js");
		expect(config.name).toBe("promise");
	});

	it("loads a defineConfig promise returning an array", () => {
		const config = loadMultiConfig("promise-multi.js");
		expect(config.map((c) => c.name)).toEqual(["first", "second"]);
	});

	it("threads --env and argv into a defineConfig function", () => {
		const config = loadConfig("env-args.js", [
			"--env",
			"name=demo",
			"--mode",
			"production"
		]);
		expect(config.name).toBe("demo:production");
	});

	it("threads --env into a defineConfig function returning an array", () => {
		const config = loadMultiConfig("env-args-multi.js", [
			"--env",
			"first=a",
			"--env",
			"second=b"
		]);
		expect(config.map((c) => c.name)).toEqual(["a", "b"]);
	});
});
