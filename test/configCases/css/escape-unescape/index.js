import * as styles from "./style.modules.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it(`should work with URLs in CSS`, done => {
	const links = document.getElementsByTagName("link");
	const css = [];

	for (const link of links) {
		css.push(link.sheet.css);
	}

	// The snapshot is of unminified output.
	if (!MINIMIZE) {
		expect(css).toMatchSnapshot('css');
	}
	expect(styles).toMatchSnapshot('classes');
	done();
});
