import * as styles from "./entry.modules.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it("orders composes-from-file imports topologically across rules", () => {
	const link = document
		.getElementsByTagName("link")
		.find((l) => l.href.endsWith("bundle0.css"));
	expect(styles).toMatchSnapshot();
	// Last, so skipping it keeps the other snapshot's key; it is of unminified output.
	if (!MINIMIZE) expect(link.sheet.css).toMatchSnapshot();
});
