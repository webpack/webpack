import { readFileSync } from "fs";

const isBrowser = typeof window !== "undefined";

// Patterns, so the asserted phrases never appear verbatim in this file, which is
// itself embedded into the bundle being inspected; a minimizer re-quotes them.
const staticImport = new RegExp("from\\s*[\"'`]node:fs[\"'`]");
const getter = new RegExp("getBuiltinModule\\([\"'`]node:fs[\"'`]\\)");

it("should read the ESM-imported builtin on node", () => {
	if (!isBrowser) {
		expect(typeof readFileSync).toBe("function");
	}
});

it("should statically import the builtin only when the getter is unknown", () => {
	if (isBrowser) return;
	const source = readFileSync(
		require("path").join(
			__STATS__.children[__STATS_I__].outputPath,
			`bundle${__STATS_I__}.mjs`
		),
		"utf-8"
	);
	// a minimizer renames `__webpack_modules__`, so the header is all there is
	const end = source.indexOf("__webpack_modules__");
	const header = end < 0 ? source : source.slice(0, end);
	if (__STATS_I__ === 0) {
		expect(header).not.toMatch(staticImport);
		expect(source).toMatch(getter);
	} else {
		expect(header).toMatch(staticImport);
	}
});

it("should yield false against a browser `process` shim without the getter", () => {
	if (isBrowser || __STATS_I__ !== 0) return;
	const source = readFileSync(
		require("path").join(
			__STATS__.children[__STATS_I__].outputPath,
			`bundle${__STATS_I__}.mjs`
		),
		"utf-8"
	);
	// the guarded getter call one binding is initialized with; a minimizer may
	// compare `typeof process` from either side
	const [, expression] = new RegExp(
		`=\\s*([^=;,]*typeof process[^;]*?${getter.source})`
	).exec(source);
	// eslint-disable-next-line no-new-func
	const evaluate = new Function("process", `return ${expression};`);
	expect(evaluate({ env: {} })).toBe(false);
	expect(evaluate(process)).toBe(require("fs"));
});
