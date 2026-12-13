import "./style.css";

it("should compile", done => {
	const links = document.getElementsByTagName("link");
	const css = [];

	for (const link of links) {
		css.push(link.sheet.css);
	}

	if (__non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE) {
		// The snapshot holds unminified text; minified, each sheet still loads.
		expect(css.length).toBeGreaterThan(0);
		for (const sheet of css) expect(sheet).toMatch(/\S/);
	} else {
		expect(css).toMatchSnapshot();
	}
	done();
});
