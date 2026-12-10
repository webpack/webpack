import "./style.css";

const cssText = () =>
	Array.from(window.document.getElementsByTagName("style"), (style) =>
		style.textContent
	).join("\n");

it("should keep injected styles that moved into a new initial chunk", (done) => {
	expect(cssText()).toMatch(/color:\s*red\b/);
	NEXT(
		require("../../update")(done, true, () => {
			expect(cssText()).toMatch(/color:\s*blue\b/);
			expect(cssText()).not.toMatch(/color:\s*red\b/);
			done();
		})
	);
});

module.hot.accept();
