"use strict";

// The calls of code made from strings, which an interpreter runs.

/**
 * @param {unknown} stack an error's stack
 * @returns {string[]} its lines that are of this file or of code it evaluated
 */
const trim = (stack) =>
	String(stack)
		.split("\n")
		.map((line) =>
			line.replace(
				/(\(|at |async )[^(]*?stacks-evaluated\.js:/g,
				"$1stacks-evaluated.js:"
			)
		)
		.filter(
			(line, i) =>
				i === 0 ||
				(!/\bwrapped\b/.test(line) &&
					/stacks-evaluated\.js:|some\/file\.js|\(<anonymous>\)/.test(line))
		);
const linesOf = (run) => {
	try {
		run();
	} catch (err) {
		return trim(err.stack);
	}
	return [];
};
// eslint-disable-next-line no-unused-vars
const boom = () => {
	throw new Error("boom");
};

exports.direct = () => linesOf(() => eval("1;\n boom()"));
exports.nested = () =>
	linesOf(() => eval("(function f() {\n\n  eval('boom()'); })()"));
exports.indirect = () => linesOf(() => (0, eval)("(() => { null.x; })()"));
exports.made = () =>
	linesOf(() => new Function("a", "b", "return a.\nb.c;")({}));
exports.methods = () =>
	linesOf(() =>
		eval(
			"class A { m() { return this.n(); } n() { undefinedName; } }; new A().m()"
		)
	);
exports.constructed = () =>
	linesOf(() => eval("new (function K() { this.v = 1; null.z; })()"));
exports.inConstructor = () =>
	linesOf(
		() =>
			new (class {
				constructor() {
					eval("new.target; null.x");
				}
			})()
	);
exports.named = () =>
	linesOf(() =>
		eval(
			"function deep() { throw new TypeError('t'); }\n deep(); //# sourceURL=some/file.js"
		)
	);
exports.long = () => linesOf(() => eval(`${"var a = 1;\n".repeat(200)}a.b.c`));
exports.awaited = async () => {
	try {
		await (0, eval)(
			"(async function outer() { await null; await (async () => { await 1; missing; })(); })()"
		);
	} catch (err) {
		return trim(err.stack);
	}
};
exports.generated = () =>
	linesOf(() => [
		...eval("(function* g() { yield 1; throw new Error('g'); })()")
	]);
exports.mapped = () =>
	linesOf(() => [1].map(eval("(function each(x) { return x.a.b; })")));
exports.overflow = () =>
	linesOf(() => eval("(function r() { r(); })()")).length;
exports.sites = () => {
	Error.prepareStackTrace = (error, sites) =>
		sites
			.slice(0, 2)
			.map((site) => [
				site.isEval(),
				trim(site.getEvalOrigin()),
				site.getLineNumber(),
				site.getColumnNumber(),
				site.getFunctionName(),
				site.getFileName() === undefined
			]);
	return eval("new Error('q').stack");
};

// Jest gives errors a stack of its own, and a longer one.
const natively = (run) => {
	const wrapped = async () => {
		const { prepareStackTrace, stackTraceLimit } = Error;
		Error.prepareStackTrace = undefined;
		Error.stackTraceLimit = 10;
		try {
			return await run();
		} finally {
			Error.prepareStackTrace = prepareStackTrace;
			Error.stackTraceLimit = stackTraceLimit;
		}
	};
	return wrapped;
};
for (const name of Object.keys(exports)) {
	exports[name] = natively(exports[name]);
}
