/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Makes scripts of test files that are modules, and gives those of core-js the
 * part of QUnit they use, so that each test prints whether it passed.
 */

// What a suite prints around tests that go on after the script ends.
const STARTED = "# started";
const ENDED = "# ended";
// What it prints before the name of a test that passed.
const PASSED = "ok ";

const HOST = `var modules = Object.create(null);
var pure = (name) => {
	const [, ...parts] = name.split("/").slice(1);
	const camel = (text) => text.replace(/-(.)/g, (all, letter) => letter.toUpperCase());
	const [from, key] = parts;
	if (from === "environment-v8-version") return false;
	if (from === "is-iterable") return (value) => Object(value)[Symbol.iterator] !== undefined;
	const holder = globalThis[from[0].toUpperCase() + camel(from.slice(1))];
	const found = key === undefined ? holder : holder[camel(key)];
	if (found !== undefined) return found;
	const method = holder.prototype[camel(key)];
	return (target, ...args) => Reflect.apply(method, target, args);
};
var QUnit = (() => {
	const PASSED = "${PASSED}";
	const same = (a, b) => (a === b ? a !== 0 || 1 / a === 1 / b : a !== a && b !== b);
	const isDeeply = (a, b, seen = []) => {
		if (a === b || same(a, b)) return true;
		if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
		const tag = Object.prototype.toString.call(a);
		if (tag !== Object.prototype.toString.call(b)) return false;
		if (seen.some(([left, right]) => left === a && right === b)) return true;
		const pairs = [...seen, [a, b]];
		if (tag === "[object Date]" || tag === "[object Number]" || tag === "[object String]" || tag === "[object Boolean]") return same(a.valueOf(), b.valueOf());
		if (tag === "[object RegExp]") return String(a) === String(b);
		if (tag === "[object Map]" || tag === "[object Set]") return isDeeply([...a], [...b], pairs);
		const keysOf = (value) => {
			const keys = [];
			for (const key in value) keys.push(key);
			return keys.sort();
		};
		const keys = keysOf(a);
		const others = keysOf(b);
		return a.length === b.length && keys.length === others.length && keys.every((key, i) => key === others[i] && isDeeply(a[key], b[key], pairs));
	};
	const show = (value) => {
		try {
			return typeof value === "symbol" || typeof value === "function" ? typeof value : String(value);
		} catch (err) {
			return "?";
		}
	};
	const matches = (err, expected) =>
		expected === undefined || typeof expected === "string" ||
		(expected instanceof RegExp ? expected.test(String(err)) : typeof expected === "function" ? err instanceof expected || expected.prototype === undefined && expected(err) === true : true);
	const assert = {
		pushResult({ result, actual, expected, message }) {
			if (result) return;
			this.failures++;
			print("# " + this.title + ": " + message + ": got " + show(actual) + ", expected " + show(expected));
		},
		ok(value, message) { this.pushResult({ result: !!value, actual: value, expected: true, message }); },
		notOk(value, message) { this.pushResult({ result: !value, actual: value, expected: false, message }); },
		equal(a, b, message) { this.pushResult({ result: a == b, actual: a, expected: b, message }); },
		notEqual(a, b, message) { this.pushResult({ result: a != b, actual: a, expected: b, message }); },
		strictEqual(a, b, message) { this.pushResult({ result: a === b, actual: a, expected: b, message }); },
		notStrictEqual(a, b, message) { this.pushResult({ result: a !== b, actual: a, expected: b, message }); },
		deepEqual(a, b, message) { this.pushResult({ result: isDeeply(a, b), actual: a, expected: b, message }); },
		notDeepEqual(a, b, message) { this.pushResult({ result: !isDeeply(a, b), actual: a, expected: b, message }); },
		throws(run, expected, message) {
			let result = false;
			let actual;
			try {
				run();
			} catch (err) {
				actual = err;
				result = matches(err, expected);
			}
			this.pushResult({ result, actual, expected, message: typeof expected === "string" ? expected : message });
		},
		rejects(promise, expected, message) {
			const done = this.async();
			return promise.then(() => this.ok(false, message), (err) => this.ok(matches(err, expected), message)).then(done);
		},
		expect() {},
		timeout() {},
		async() {
			let resolve;
			this.waits.push(new Promise((settle) => { resolve = settle; }));
			return resolve;
		}
	};
	const tests = [];
	const run = async () => {
		print("${STARTED}");
		for (const [title, test] of tests) {
			const own = Object.create(assert, {
				title: { value: title },
				failures: { value: 0, writable: true },
				waits: { value: [] }
			});
			try {
				await test.call({}, own);
				await Promise.all(own.waits);
			} catch (err) {
				own.pushResult({ result: false, actual: err, expected: "no error", message: "threw" });
			}
			print((own.failures === 0 ? PASSED : "FAILED ") + title);
		}
		print("${ENDED}");
	};
	return {
		assert,
		test(title, test) {
			if (tests.push([title, test]) === 1) setTimeout(run, 0);
		},
		module() {},
		skip() {},
		testDone() {}
	};
})();
`;

/**
 * @param {string} code a module that imports nothing but `./assert.js`
 * @returns {string} it as a script beside that one
 */
const asScript = (code) =>
	code.replace(/^import .*"\.\/assert\.js";?$|^export (?=\w+ )/gm, "");

/**
 * @param {string} code a module
 * @param {string} file its name, by which others import it
 * @returns {string} it as a script that leaves what it exports in `modules`
 */
const asScope = (code, file) => {
	const body = code
		.replace(
			/^import \{([^}]*)\} from '(?:[^']*\/)?([^'/]+)';$/gm,
			(_all, names, from) =>
				`const {${names.replace(/ as /g, ": ")}} = modules["${from}"];`
		)
		.replace(/^import (\w+) from '([^']+)';$/gm, 'const $1 = pure("$2");')
		.replace(/^export (const|let) (\w+) =/gm, "$1 $2 = exports.$2 =")
		.replace(
			/^export (async function|function)(\*?) (\w+)/gm,
			"exports.$3 = $3;\n$1$2 $3"
		);
	return `(() => {\n"use strict";\nconst exports = modules["${file}"] = {};\n${body}\n})();`;
};

module.exports.ENDED = ENDED;
module.exports.HOST = HOST;
module.exports.PASSED = PASSED;
module.exports.STARTED = STARTED;
module.exports.asScope = asScope;
module.exports.asScript = asScript;
