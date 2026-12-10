import "./loader!./style.css";

it("should work", async function (done) {
	const links = window.document.getElementsByTagName("link");
	expect(links[0].sheet.css).toMatch(/color:\s*red\b/);

	NEXT(require("../../update")(done, {
		ignoreErrored: true
	}, () => {
		expect(links[0].sheet.css).not.toMatch(/color:\s*red\b/);
		// the error is a CSS comment, which a minimized build strips
		if (!process.env.WEBPACK_TEST_MINIMIZE) {
			expect(links[0].sheet.css).toContain("Error in loader");
		}

		NEXT(require("../../update")(done, {
			ignoreErrored: true
		}, () => {
			expect(links[0].sheet.css).toMatch(/color:\s*blue\b/);

			done();
		}));
	}));
});

if (import.meta.webpackHot) {
	import.meta.webpackHot.accept("./loader!./style.css");
}

