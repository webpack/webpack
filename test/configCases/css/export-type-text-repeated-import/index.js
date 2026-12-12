import text from "./main.css";
import chain from "./chain-0.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it("should render a stylesheet imported twice at its first and last position", () => {
	const selectors = text.match(/\.[a-z]+(?=\s*\{)/g);
	// The minifier drops the first copy, which the identical last one overrides.
	expect(selectors).toEqual(
		MINIMIZE
			? [".left", ".shared", ".right", ".main"]
			: [".shared", ".left", ".shared", ".right", ".main"]
	);
});

it("should render each stylesheet of a deeply repeated chain at most twice", () => {
	const selectors = chain.match(/\.chain-\d+(?=\s*\{)/g);
	const expected = [];
	// first copies, deepest first, then last copies in the same order; the
	// minifier drops the first copies, which the identical last ones override
	for (let copy = MINIMIZE ? 1 : 0; copy < 2; copy++) {
		for (let i = 19; i > 0; i--) expected.push(`.chain-${i}`);
	}
	expected.push(".chain-0");
	expect(selectors).toEqual(expected);
});
