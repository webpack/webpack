import * as styles from "./style.modules.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it("handles upper- and mixed-case CSS names case-insensitively", (done) => {
	const links = document.getElementsByTagName("link");
	const css = [];

	for (const link of links) {
		css.push(link.sheet.css);
	}

	// `composes` (mixed-case) resolves, so `box` exports both class names.
	expect(styles.box.split(" ")).toContain(styles.base.split(" ")[0]);
	// `@KEYFRAMES Spin` is scoped, so the exported animation name is not the
	// verbatim `Spin` and `Animation-Name` references the scoped identifier.
	// The minimizer lowercases property names.
	expect(css.join("\n")).toMatch(
		MINIMIZE ? /animation-name:/i : /Animation-Name:/
	);

	// The snapshot is of unminified output.
	if (!MINIMIZE) expect(css).toMatchSnapshot("css");
	expect(styles).toMatchSnapshot("classes");
	done();
});
