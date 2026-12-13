import * as styles from "./styles.module.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it("should work with asset modules", async () => {
	const links = [...document.getElementsByTagName("link")];

	// The snapshot is of unminified output, under a hint of its own so skipping it
	// leaves the class map snapshot's key alone.
	if (!MINIMIZE) {
		expect(links.find((item) => /bundle/.test(item.href)).sheet.css).toMatchSnapshot("css");
	}
	expect(styles).toMatchSnapshot();
});
