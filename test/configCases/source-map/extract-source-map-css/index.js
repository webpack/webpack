import "./app.css";

it("should compile", done => {
	const links = document.getElementsByTagName("link");
	const css = [];

	for (const link of links) {
		css.push(link.sheet.css);
	}

	// a minimizer reorders the declarations, so there check the rules are
	// all there and the map is still linked
	if (__non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE) {
		const text = css.join("");
		for (const selector of ["*", ".row", ".col-inner", ".col-s3"]) {
			expect(text).toContain(`${selector}{`);
		}
		expect(text).toContain("/*# sourceMappingURL=bundle0.css.map*/");
	} else {
		expect(css).toMatchSnapshot();
	}
	done();
});
