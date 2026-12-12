import root from "./text-root.text.css";
import leaf from "./text-leaf.text.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

const STATS = __STATS__.children[__STATS_I__];
// The minimizer declares `@charset` only where the text needs one, and this is ASCII.
const CHARSET = MINIMIZE ? null : ["@charset"];

it("should concatenate text-export css modules", () => {
	expect(typeof root).toBe("string");
	expect(typeof leaf).toBe("string");

	// Single @charset at byte 0 even after concatenating a chain.
	expect(root.match(/@charset/g)).toEqual(CHARSET);
	if (CHARSET) expect(root.startsWith('@charset "UTF-8";\n')).toBe(true);
	expect(root).toContain(".text-leaf");
	expect(root).toContain(".text-root");

	expect(leaf.match(/@charset/g)).toEqual(CHARSET);
});

it("should fold every text module into a single concatenated module", () => {
	const concatModules = STATS.modules.filter((m) => m.modules);
	expect(concatModules.length).toBe(1);
	// index-text.js + text-root + text-leaf = 3
	expect(concatModules[0].modules.length).toBeGreaterThanOrEqual(3);
});

it("should not include the require runtime in the text-export bundle", () => {
	const fs = __non_webpack_require__("fs");
	const path = __non_webpack_require__("path");
	const source = fs.readFileSync(
		path.join(STATS.outputPath, `bundle${__STATS_I__}.js`),
		"utf-8"
	);

	// The webpack require runtime template defines a private cache variable, so that
	// name detects whether the runtime was pulled in. The class keeps the pattern from
	// matching this file's own source once inlined.
	expect(source).not.toMatch(/__webpack_module_[c]ache__/);
});
