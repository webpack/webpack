import * as styles from "./style.module.css";

const cssText = () =>
	Array.from(window.document.getElementsByTagName("link"), (link) =>
		link.sheet ? link.sheet.css : ""
	).join("\n");

it("should load a CSS module that moved into a new initial chunk", (done) => {
	expect(cssText()).toMatch(/color:\s*red\b/);
	NEXT(
		require("../../update")(done, true, () => {
			expect(cssText()).toMatch(/color:\s*blue\b/);
			expect(cssText()).not.toMatch(/color:\s*red\b/);
			done();
		})
	);
});

module.hot.accept("./style.module.css", () => {
	expect(styles).toHaveProperty("other");
});
