// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

/**
 * @param {string} name entry name
 * @returns {string} the css file of that entry
 */
const readCss = (name) =>
	fs.readFileSync(path.join(__dirname, `bundle${__STATS_I__}-${name}.css`), "utf-8");

/**
 * @param {string} css the stylesheet text
 * @returns {string[]} its rules in order, each with the condition it is under
 */
const rules = (css) => {
	const pattern = /(?:(@layer foo|@media screen)\s*\{\s*)?\.([a-z]+)\s*\{/g;
	/** @type {string[]} */
	const found = [];
	let match;
	while ((match = pattern.exec(css)) !== null) {
		found.push(match[1] ? `${match[1]} ${match[2]}` : match[2]);
	}
	return found;
};

/**
 * The minifier drops a top-level rule that an identical later one overrides.
 * @param {string[]} expected rules of the unminified text
 * @returns {string[]} rules of the text as this build writes it
 */
const lastCopies = (expected) =>
	MINIMIZE
		? expected.filter(
				(rule, index) =>
					rule.startsWith("@") || expected.indexOf(rule, index + 1) === -1
			)
		: expected;

/**
 * @param {EXPECTED_ANY=} order the namespace of order.css
 * @param {EXPECTED_ANY=} witness the namespace of witness.css
 * @param {EXPECTED_ANY=} sized the namespace of sized.css
 * @param {EXPECTED_ANY=} reverse the namespace of reverse.css
 */
export default (order, witness, sized, reverse) => {
	it(`should order and keep the copies a route without a cycle reaches (${EXPORT_TYPE})`, () => {
		if (EXPORT_TYPE === "shared") {
			// a chunk two entries share: both ask for the roots in the same order
			expect(rules(readCss("shared-roots"))).toEqual([
				"c",
				"a",
				"d",
				"@layer foo a"
			]);
			return;
		}
		if (EXPORT_TYPE === "agree") {
			// both entries ask for `roots-a.css` first, so its plain copy stays first
			expect(rules(readCss("shared-roots"))).toEqual([
				"c",
				"a",
				"@layer foo a",
				"d"
			]);
			return;
		}
		if (EXPORT_TYPE === "conflict") {
			// the entries ask for the roots in different orders, so no one order holds
			expect(rules(readCss("shared-roots")).sort()).toEqual([
				"@layer foo a",
				"a",
				"c",
				"d"
			]);
			return;
		}
		if (EXPORT_TYPE === "link") {
			// each stylesheet once, where a route without a cycle first reaches it
			expect(rules(readCss("order"))).toEqual(["b", "a", "d", "@layer foo a", "c"]);
			expect(rules(readCss("witness"))).toEqual([
				"y",
				"x",
				"b",
				"a",
				"@media screen a"
			]);
			// the roots a JS entry imports, in its import order
			expect(rules(readCss("roots"))).toEqual(["c", "a", "d", "@layer foo a"]);
			expect(rules(readCss("nested"))).toEqual(["c", "a", "d", "@layer foo a"]);
			expect(rules(readCss("weak"))).toEqual(["c", "a", "d", "@layer foo a"]);
			// one root only: the import of it back repeats it
			expect(rules(readCss("async-roots"))).toEqual(["c", "a"]);
			return;
		}
		// merged text keeps the first and the last place of each stylesheet
		expect(rules(order.default)).toEqual(lastCopies(["b", "a", "d", "@layer foo a", "b", "c"]));
		expect(rules(witness.default)).toEqual(lastCopies([
			"y",
			"x",
			"b",
			"a",
			"@media screen a",
			"y",
			"x",
			"b"
		]));
		// `sized-a.css` layer(foo) first comes after `sized-d.css`
		expect(rules(sized.default)).toEqual(lastCopies([
			"y",
			"x",
			"b",
			"a",
			"d",
			"@layer foo y",
			"@layer foo x",
			"@layer foo b",
			"@layer foo a",
			"@layer foo a",
			"y",
			"x",
			"b"
		]));
		// the full order is x z a b d z x b a r: the last `x` follows `d`
		expect(rules(reverse.default)).toEqual(lastCopies(["x", "z", "a", "b", "d", "z", "x", "b", "a", "r"]));
	});
};
