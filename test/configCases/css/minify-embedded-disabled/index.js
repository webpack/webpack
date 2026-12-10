import text from "./style.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it("should leave embedded CSS alone when nothing taps the hook", () => {
	// The snapshot is of unminified output.
	if (!MINIMIZE) {
		expect(text).toMatchSnapshot();
	}
});
