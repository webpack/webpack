import * as styles from "./style.module.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it("should allow to disable options", () => {
	expect(styles).toMatchSnapshot("options classes");

	const fs = __non_webpack_require__("fs");
	const path = __non_webpack_require__("path");
	const cssOutputFilename = `bundle6.css`;

	const cssContent = fs.readFileSync(
		path.join(__dirname, cssOutputFilename),
		"utf-8"
	);
	// The snapshot is of unminified output.
	if (!MINIMIZE) {
		expect(cssContent).toMatchSnapshot("options css");
	}
});
