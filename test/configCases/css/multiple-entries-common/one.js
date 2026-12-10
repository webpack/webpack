import "./a.css";
import "./b.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it("should work", async () => {
	await import("./async-one.js");

	const links = document.getElementsByTagName("link");

	// The snapshots are of unminified output.
	if (!MINIMIZE) {
		expect(links.find((item) => /one\.css/.test(item.href)).sheet.css).toMatchSnapshot("initial");
		expect(links.find((item) => /async-one_js-c_css-d_css\.chunk\.css/.test(item.href)).sheet.css).toMatchSnapshot("async");
	}
});
