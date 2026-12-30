/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Runs the tests other engines have of their own on the dynamic mode, from a
 * checkout of the engine. They test one engine's version and options, so each
 * runs on Node.js first, and only one that passes there counts.
 *
 * `node engines.js v8|quickjs|core-js <checkout> [--out results.json] [--base results.json] [path…]`,
 * each path under the engine's directory of tests.
 */

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const {
	ENDED,
	HOST: QUNIT,
	PASSED,
	STARTED,
	asScope,
	asScript
} = require("./engines-qunit");
const { expectCrash, runAll, serve, summarize } = require("./workers");
const { EVALUATOR_PART, usedParts } = require("./index");

/** @import { Unit } from "./lower.js" */

// How long a test may take on each side, and on both with all around it.
const NODE_TIMEOUT = 10000;
const TIMEOUT = 60000;
// The lines of a stack that are of Node.js and of this file, below a test's own.
const OWN_FRAMES = new RegExp(
	`\\n +at .*(?:\\bnode:|${__dirname.replace(/[^\w/-]/g, "\\$&")}).*`,
	"g"
);
// What the runner says of a test that does not count.
const SKIPPED = "skipped: ";

/**
 * @typedef {object} Suite
 * @property {string} directory where its tests are in a checkout
 * @property {RegExp} foreign what a test names that is the engine's own, not the language's
 * @property {string[]} harness what a test runs after, relative to the checkout
 * @property {string} reports a script after it that makes it print each failure
 * @property {string} host a script that gives what the engine's shell does
 * @property {((code: string, file: string) => string)=} toScript makes a script of a file that is a module
 */

// The engine's internal functions, not a remainder: no operand stands before.
const NATIVE = /(^|[^\w$)\]\s]|\breturn\b|\n)(\s*)%(_?[A-Z]\w*)\(/g;
// The harness reports a failure by a throw, which a promise or a test may catch.
// What it says after a `#` is for the reader, as engines word errors their own way.
const REPORTS = `
failWithMessage = ((fail) => function failWithMessage(message) {
	print("FAILED");
	fail(message);
})(failWithMessage);
MjsUnitAssertionError = class extends MjsUnitAssertionError {
	constructor(messageOf) {
		print("# " + messageOf());
		super(messageOf);
	}
};
`;

/** @type {Record<string, Suite>} */
const SUITES = {
	v8: {
		directory: "test/mjsunit",
		foreign:
			/\b(?:WebAssembly|Realm|Worker|d8\.(?!file\.execute|test\b)|asm|Intl|Sandbox|async_hooks|version\()\b|"use asm"|\bimport\(/,
		harness: ["test/mjsunit/mjsunit.js"],
		reports: REPORTS,
		// Every `%Name()` of V8's own becomes a call of one of these.
		host: `var natives = {
	ArrayBufferDetach(buffer) { buffer.transfer(); },
	IsUndetectable() { return false; },
	ToLength(value) { return Math.min(Math.max(Math.trunc(value) || 0, 0), Number.MAX_SAFE_INTEGER); },
	Call(target, receiver, ...args) { return Reflect.apply(target, receiver, args); },
	NewArray() { return []; },
	MakeError(id, text) { return new Error(text); }
};
natives = new Proxy(natives, { get: (own, name) => own[name] || function () {} });
var d8 = { file: { execute() {} }, test: {} };
var load = () => {};
var gc = () => {};
var testRunner = undefined;
console.error = print;
delete globalThis.global;
`
	},
	quickjs: {
		directory: "tests",
		foreign:
			/qjs:|\bstd\.|\bos\.|\bWorker\b|^import (?!.*"\.\/assert\.js")|\bimport\(/m,
		harness: ["tests/assert.js"],
		reports: "",
		host: "var gc = () => {};\n",
		toScript: asScript
	},
	"core-js": {
		directory: "tests/unit-global",
		foreign:
			/wpt-url-resources|getBuiltInNodeModule|\b(?:DOMException|structuredClone|setImmediate|URLSearchParams|URL|Observable|Intl)\b/,
		harness: [
			"tests/helpers/constants.js",
			"tests/helpers/helpers.js",
			"tests/helpers/qunit-helpers.js"
		],
		reports: "",
		host: QUNIT,
		toScript: asScope
	}
};
/**
 * What a run came to.
 * @typedef {object} Outcome
 * @property {string} error the error it threw, `""` for none
 * @property {string[]} printed what it printed
 */

/**
 * @param {unknown} err what was thrown
 * @returns {string} its name and message
 */
const describeError = (err) => {
	try {
		const { name, message } =
			/** @type {{ name?: unknown, message?: unknown }} */ (new Object(err));
		return message === undefined ? String(err) : `${name}: ${message}`;
	} catch (_err) {
		return "an object that throws once it is shown";
	}
};

/**
 * @param {Suite} suite the suite
 * @param {string} checkout the engine's checkout
 * @param {string} test a test's path in it
 * @returns {{ units: Unit[], reason: string }} the scripts to run, or why the test is not one for others
 */
const readTest = (suite, checkout, test) => {
	const file = path.join(checkout, suite.directory, test);
	const read = (/** @type {string} */ name) => {
		const text = fs
			.readFileSync(name, "utf8")
			.replace(NATIVE, "$1$2natives.$3(");
		return suite.toScript === undefined
			? text
			: suite.toScript(text, path.basename(name));
	};
	const code = read(file);
	const found = suite.foreign.exec(code);
	if (found !== null) return { units: [], reason: found[0] };
	/** @type {Unit[]} */
	const units = [{ code: suite.host, file: "host.js", goal: "script" }];
	for (const name of suite.harness) {
		units.push({
			code: read(path.join(checkout, name)) + suite.reports,
			file: path.basename(name),
			goal: "script"
		});
	}
	for (const [, , name] of code.matchAll(
		/\b(?:d8\.file\.execute|load)\((["'])([^"'\n]+)\1\)/g
	)) {
		if (name.endsWith("mjsunit.js")) continue;
		const target = path.join(checkout, name);
		if (!fs.existsSync(target)) return { units, reason: name };
		const loaded = read(target);
		const inside = suite.foreign.exec(loaded);
		if (inside !== null) return { units, reason: inside[0] };
		units.push({ code: loaded, file: name, goal: "script" });
	}
	units.push({ code, file: test, goal: "script" });
	return { units, reason: "" };
};

/**
 * Lets what a test left to promises and timers run.
 * @param {string[]} printed what it prints: `STARTED`, it is done once `ENDED` is
 * @returns {Promise<void>} once it did
 */
const settle = async (printed) => {
	for (
		let i = 0;
		i < 3 ||
		(i < 2000 && printed.includes(STARTED) && !printed.includes(ENDED));
		i++
	) {
		await new Promise((resolve) => {
			setTimeout(resolve, 5);
		});
	}
};

/**
 * @param {Unit[]} units scripts
 * @returns {Promise<Outcome>} what they come to on Node.js
 */
const runOnNode = async (units) => {
	/** @type {Outcome} */
	const outcome = { error: "", printed: [] };
	const print = (/** @type {unknown[]} */ ...values) => {
		outcome.printed.push(values.map(String).join(" "));
	};
	const context = vm.createContext({
		print,
		setTimeout,
		clearTimeout,
		setInterval,
		clearInterval,
		queueMicrotask,
		console: { log: print, error: print }
	});
	try {
		for (const { code, file } of units) {
			vm.runInContext(code, context, {
				filename: file,
				timeout: NODE_TIMEOUT
			});
		}
	} catch (err) {
		outcome.error = describeError(err);
	}
	await settle(outcome.printed);
	return outcome;
};

/**
 * @param {Unit[]} units scripts
 * @returns {Promise<Outcome>} what they come to compiled
 */
const runCompiled = async (units) => {
	const { compileDynamic } = require("./index");
	const { instantiate } = require("./host");

	/** @type {Outcome} */
	const outcome = { error: "", printed: [] };
	try {
		instantiate(
			await compileDynamic(units, {
				optimize: false,
				isSplit: true,
				keepSource: true,
				evaluates: true,
				// The harness needs none of them.
				parts: usedParts(units.slice(-1))
			}),
			{
				print: (text) => outcome.printed.push(text),
				collectsEvery: Number(process.env.STRESS || 0)
			}
		);
	} catch (err) {
		outcome.error = describeError(err);
	}
	await settle(outcome.printed);
	return outcome;
};

/**
 * @param {string} name the suite, the checkout and a test in it, a line each
 * @returns {Promise<string>} `""` when it passes, else why not
 */
const runTest = async (name) => {
	const [suite, checkout, test] = name.split("\n", 3);
	const { units, reason } = readTest(SUITES[suite], checkout, test);
	if (reason !== "") return `${SKIPPED}${reason}`;
	expectCrash(`${SKIPPED}Node.js crashed or never ended`);
	const expected = await runOnNode(units);
	expectCrash();
	if (expected.error !== "") return `${SKIPPED}on Node.js ${expected.error}`;
	const actual = await runCompiled(units);
	if (actual.error !== "") {
		const { printed } = actual;
		const last = printed.length === 0 ? "" : printed[printed.length - 1];
		return last.startsWith("# ") ? last : actual.error;
	}
	if (expected.printed.includes(STARTED)) {
		const missing = expected.printed.find(
			(line) => line.startsWith(PASSED) && !actual.printed.includes(line)
		);
		if (missing === undefined) return "";
		const title = missing.slice(PASSED.length);
		const said = actual.printed.find((line) => line.startsWith(`# ${title}: `));
		return said === undefined ? `# ${title}: never ended` : said;
	}
	const textOf = (/** @type {Outcome} */ { printed }) =>
		printed
			.filter((line) => !line.startsWith("# "))
			.join("\n")
			.replace(OWN_FRAMES, "")
			// The harness of V8 lines frames up, those of Node.js among them.
			.replace(/ {2,}/g, " ");
	const wanted = textOf(expected);
	const printed = textOf(actual);
	return printed === wanted
		? ""
		: `printed ${JSON.stringify(printed.slice(0, 200))}, not ${JSON.stringify(wanted.slice(0, 200))}`;
};

/**
 * @param {string} root the directory of tests
 * @param {string} from a file or directory under it
 * @param {string[]} into where its tests go
 * @returns {string[]} them
 */
const testsIn = (root, from, into = []) => {
	const full = path.join(root, from);
	if (fs.statSync(full).isDirectory()) {
		for (const name of fs.readdirSync(full).sort()) {
			testsIn(root, path.join(from, name), into);
		}
	} else if (from.endsWith(".js")) {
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
	const [suite, directory, ...paths] = args;
	const checkout = path.resolve(directory);
	const root = path.join(checkout, SUITES[suite].directory);
	const all = (paths.length === 0 ? [""] : paths).flatMap((from) =>
		testsIn(root, from)
	);
	const prefix = `${suite}\n${checkout}\n`;
	/** @type {Map<string, string[]>} */
	const needed = new Map([["", [EVALUATOR_PART]]]);
	for (const test of all) {
		const { units, reason } = readTest(SUITES[suite], checkout, test);
		if (reason !== "") continue;
		const parts = usedParts(units.slice(-1));
		needed.set(parts.join("+"), [EVALUATOR_PART, ...parts]);
	}
	const outcomes = await runAll(
		__filename,
		all.map((test) => prefix + test),
		TIMEOUT,
		[...needed.values()]
	);
	const results = new Map(
		all.map((test) => [
			test,
			/** @type {string} */ (outcomes.get(prefix + test))
		])
	);
	const counted = all.filter(
		(test) => !(/** @type {string} */ (results.get(test)).startsWith(SKIPPED))
	);
	console.log(`${all.length - counted.length} of ${all.length} do not count`);
	summarize(counted, results, { out, base });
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
