import "package/styles.css";
import "./style.css";

it("should work and enforce create vendor CSS chunk", () => {
	const links = document.getElementsByTagName("link");
	const css = [];

	for (const link of links) {
		css.push(link.sheet.css);
	}

	if (__non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE) {
		// minified sheets drop the path banners and whitespace the snapshot holds
		expect(css).toHaveLength(2);
		expect(css[0]).toMatch(/body\s*\{\s*background:\s*red/);
		expect(css[1]).toMatch(/body\s*\{\s*background:\s*green/);
	} else {
		expect(css).toMatchSnapshot();
	}
});
