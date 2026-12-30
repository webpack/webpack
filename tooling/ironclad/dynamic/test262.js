/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Runs test262 on the dynamic mode, every test as strict and as sloppy code as
 * the suite asks, and prints how many pass in each directory.
 *
 * `node test262.js [--out results.json] [--base results.json] [path…]`, each path
 * under `test/`; with a base, the tests whose outcome changed are listed. With
 * `STRESS=1` the collector runs at every chance, `STRESS=7` at every seventh; with `EVALUATE=1` each script
 * is compiled and interpreted by the program itself, as `$262.evalScript` does.
 */

const fs = require("fs");
const path = require("path");
const { runAll, serve, summarize } = require("./workers");

/** @import { Unit } from "./lower.js" */

const ROOT = path.join(__dirname, "../../../test/external/test262-cases");
const TESTS = path.join(ROOT, "test");
// A test that runs longer than this is one that never ends.
const TIMEOUT = 20000;
const IS_EVALUATED = process.env.EVALUATE === "1";

/**
 * What a test's front matter says of it.
 * @typedef {object} Test
 * @property {string} code its source
 * @property {string[]} includes the harness files it needs
 * @property {Set<string>} flags its flags
 * @property {{ phase: string, type: string } | null} negative the error it must end with
 */

/**
 * @param {string} file a test's absolute path
 * @returns {Test} the test
 */
const readTest = (file) => {
	const code = fs.readFileSync(file, "utf8");
	const start = code.indexOf("/*---");
	const meta = code.slice(start + 5, code.indexOf("---*/", start));
	const listOf = (/** @type {string} */ name) => {
		const inline = new RegExp(`^${name}:\\s*\\[([^\\]]*)\\]`, "m").exec(meta);
		if (inline !== null) {
			return inline[1]
				.split(",")
				.map((item) => item.trim())
				.filter(Boolean);
		}
		const block = new RegExp(`^${name}:\\s*\\n((?:\\s+-.*\\n?)+)`, "m").exec(
			meta
		);
		return block === null
			? []
			: [...block[1].matchAll(/-\s*(\S+)/g)].map(([, item]) => item);
	};
	const negative = /^negative:\s*\n((?:[ \t]+.*\n?)+)/m.exec(meta);
	const partOf = (/** @type {string} */ name) => {
		const found = new RegExp(`${name}:\\s*(\\w+)`).exec(
			negative === null ? "" : negative[1]
		);
		return found === null ? "" : found[1];
	};
	return {
		code,
		includes: listOf("includes"),
		flags: new Set(listOf("flags")),
		negative:
			negative === null
				? null
				: { phase: partOf("phase"), type: partOf("type") }
	};
};

/** @type {Map<string, Unit>} */
const harness = new Map();

// What the suite asks of a host, as far as a program can do it itself.
const HOST = {
	code: `var $262 = (() => {
	const GLOBAL_OBJECT = 8;
	const EVALUATE_SCRIPT = 301;
	const hostOf = (global, evalScript) => ({
		global,
		evalScript,
		createRealm() {
			const realm = runtime.makeRealm(0);
			return hostOf(
				runtime.intrinsicOf(realm, GLOBAL_OBJECT),
				runtime.intrinsicOf(realm, EVALUATE_SCRIPT)
			);
		},
		detachArrayBuffer(buffer) {
			if (!buffer.detached) buffer.transfer();
		},
		gc() {
			runtime.collectAll();
		}
	});
	return hostOf(runtime.GLOBAL_OBJECT(), runtime.EVALUATE_SCRIPT());
})();`,
	file: "$262.js",
	goal: /** @type {const} */ ("script"),
	isLibrary: true
};
// What a test that makes code from a string names, `constructor` for the kinds of functions no global does.
const EVALUATES = /\b(?:eval|evalScript|createRealm|\w*Function|constructor)\b/;

/**
 * @param {string} name a harness file's name
 * @returns {Unit} it as a script of the program
 */
const harnessUnit = (name) => {
	let unit = harness.get(name);
	if (unit === undefined) {
		unit = {
			code: fs.readFileSync(path.join(ROOT, "harness", name), "utf8"),
			file: name,
			goal: "script"
		};
		harness.set(name, unit);
	}
	return unit;
};

/**
 * @param {string} file a file's absolute path
 * @param {string} type the `type` attribute it is imported with, `""` for none
 * @returns {string} its source as a module, one that does not parse when the file is not of that type
 */
const readModule = (file, type) => {
	const text = fs.readFileSync(file, type === "bytes" ? "latin1" : "utf8");
	if (type === "") return text;

	const { moduleOfText } = require("./modules");

	try {
		return moduleOfText(text, type);
	} catch (_error) {
		return ")";
	}
};

/**
 * Finds the modules a test may import: the files it names, and every fixture
 * beside it when it has an `import()`, whose argument may be computed.
 * @param {Unit} main the test's own file
 * @param {string} file its absolute path
 * @param {number} first its place among the program's files
 * @returns {Unit[]} it and those modules, each knowing what it may import
 */
const withModules = (main, file, first) => {
	const { importKey } = require("./modules");

	/** @type {{ unit: Unit, file: string, source: string }[]} */
	const found = [{ unit: main, file, source: main.code }];
	/** @type {Map<string, number>} */
	const places = new Map(
		main.goal === "module" ? [[importKey(file, ""), first]] : []
	);
	for (const { unit, file: from, source } of found) {
		if (!/\bimport\b|\bfrom\b/.test(source)) continue;
		const directory = path.dirname(from);
		const names = [...source.matchAll(/(["'])(\.\.?\/[^"'\n]+)\1/g)].map(
			([, , name]) => name
		);
		if (/\bimport\s*[.(]/.test(source)) {
			for (const name of fs.readdirSync(directory)) {
				if (name.includes("_FIXTURE")) names.push(`./${name}`);
			}
		}
		const types = ["", "json", "text", "bytes"].filter(
			(type) => type === "" || new RegExp(`["']${type}["']`).test(source)
		);
		unit.imports = new Map();
		for (const name of new Set(names)) {
			const target = path.join(directory, name);
			if (!fs.existsSync(target) || !fs.statSync(target).isFile()) continue;
			for (const type of types) {
				if (type === "" && !target.endsWith(".js")) continue;
				const key = importKey(target, type);
				let place = places.get(key);
				if (place === undefined) {
					const code = readModule(target, type);
					place = first + found.length;
					places.set(key, place);
					found.push({
						unit: {
							code,
							file: path.relative(TESTS, target),
							goal: "module",
							isImported: true
						},
						file: target,
						source: type === "" ? code : ""
					});
				}
				unit.imports.set(importKey(name, type), place);
			}
		}
	}
	return found.map(({ unit }) => unit);
};

/**
 * @param {Test} test a test
 * @param {string} file its path
 * @param {boolean} isStrict whether it runs as strict code
 * @returns {Promise<string>} `""` when it passes, else why not
 */
const runOnce = async (test, file, isStrict) => {
	const { compileDynamic, usedParts } = require("./index");
	const { instantiate } = require("./host");

	const isModule = test.flags.has("module");
	const isEvaluated = IS_EVALUATED && !isModule;
	const text = isStrict ? `"use strict";\n${test.code}` : test.code;
	const isAsync = test.flags.has("async");
	const units = test.flags.has("raw")
		? isEvaluated
			? [HOST]
			: []
		: [
				...(isEvaluated ||
				test.code.includes("$262") ||
				test.includes.includes("detachArrayBuffer.js")
					? [HOST]
					: []),
				...[
					"assert.js",
					"sta.js",
					...(isAsync ? ["doneprintHandle.js"] : []),
					...test.includes
				].map(harnessUnit)
			];
	/** @type {string[]} */
	const printed = [];
	const { negative } = test;
	let phase = "parse";
	try {
		const files = withModules(
			{
				code: isEvaluated ? `$262.evalScript(${JSON.stringify(text)});` : text,
				file,
				goal: isModule ? "module" : "script"
			},
			path.join(TESTS, file),
			units.length
		);
		const compiled = await compileDynamic([...units, ...files], {
			optimize: false,
			isSplit: true,
			// Such a test reads the source of functions.
			keepSource: test.includes.includes("nativeFunctionMatcher.js"),
			parts: usedParts([
				...units,
				{ code: text, file, goal: isModule ? "module" : "script" }
			]),
			evaluates:
				isEvaluated ||
				files.some(({ code }) => EVALUATES.test(code)) ||
				units.some(({ code }) => /\bFunction\(/.test(code))
		});
		phase = "runtime";
		instantiate(compiled, {
			print: (text) => printed.push(text),
			collectsEvery: Number(process.env.STRESS || 0)
		});
	} catch (err) {
		// The suite's own error is an object of the program, copied by the host.
		const { name, message } =
			err instanceof Error
				? err
				: {
						name: "Test262Error",
						message: String(
							/** @type {{ message?: unknown }} */ (new Object(err)).message
						)
					};
		const isRefused = message.endsWith(" is not supported in dynamic mode yet");
		if (negative !== null && !isRefused) {
			// What does not link is refused as the program is compiled, too.
			const isParse =
				!isEvaluated &&
				(negative.phase === "parse" || negative.phase === "resolution");
			if (isParse === (phase === "parse") && name === negative.type) return "";
			// Webpack's parser throws its own class of syntax error.
			if (isParse && phase === "parse" && negative.type === "SyntaxError") {
				return "";
			}
		}
		return `${isRefused ? "refused" : `${phase} ${name}`}: ${message}`;
	}
	if (negative !== null) return `no ${negative.phase} ${negative.type}`;
	if (!isAsync) return "";
	const last = printed[printed.length - 1];
	return last === "Test262:AsyncTestComplete"
		? ""
		: `async: ${last === undefined ? "never done" : last}`;
};

/**
 * @param {string} file a test's path under `test/`
 * @returns {Promise<string>} `""` when it passes in every mode the suite asks for, else why not
 */
const runTest = async (file) => {
	const test = readTest(path.join(TESTS, file));
	const { flags } = test;
	const isOnce =
		flags.has("module") || flags.has("raw") || flags.has("noStrict");
	if (!flags.has("onlyStrict")) {
		const failure = await runOnce(test, file, false);
		if (failure !== "" || isOnce) return failure;
	}
	const failure = await runOnce(test, file, true);
	return failure === "" ? "" : `strict: ${failure}`;
};

/**
 * @param {string} from a file or directory under `test/`
 * @param {string[]} into where its tests go
 * @returns {string[]} them
 */
const testsIn = (from, into = []) => {
	const full = path.join(TESTS, from);
	if (fs.statSync(full).isDirectory()) {
		for (const name of fs.readdirSync(full).sort()) {
			testsIn(path.join(from, name), into);
		}
	} else if (from.endsWith(".js") && !from.includes("_FIXTURE")) {
		into.push(from);
	}
	return into;
};

/**
 * @param {string[]} args the command line after the script
 * @returns {Promise<void>} once every test has run
 */
const main = async (args) => {
	const optionOf = (/** @type {string} */ name) => {
		const at = args.indexOf(name);
		return at === -1 ? undefined : args.splice(at, 2)[1];
	};
	const out = optionOf("--out");
	const base = optionOf("--base");
	const tests = (args.length === 0 ? ["language", "built-ins"] : args).flatMap(
		(from) => testsIn(from)
	);

	const { EVALUATOR_PART, usedParts } = require("./index");

	/** @type {Map<string, string[]>} */
	const needed = new Map([["", []]]);
	for (const file of tests) {
		const { code, includes } = readTest(path.join(TESTS, file));
		const parts = usedParts([
			{ code, file, goal: "script" },
			...includes.map(harnessUnit)
		]);
		// A worker finds what is missing here itself.
		if (IS_EVALUATED || EVALUATES.test(code)) parts.unshift(EVALUATOR_PART);
		needed.set(parts.join("+"), parts);
	}
	const results = await runAll(__filename, tests, TIMEOUT, [
		...needed.values()
	]);
	summarize(tests, results, { out, base });
};

if (process.argv[2] === "--worker") {
	// What a test leaves rejected is its own affair.
	process.on("unhandledRejection", () => {});
	process.on("uncaughtException", () => {});
	serve(runTest);
} else {
	main(process.argv.slice(2)).catch((err) => {
		console.error(err);
		process.exitCode = 1;
	});
}
