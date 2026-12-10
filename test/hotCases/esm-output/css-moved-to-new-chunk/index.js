import update from "../../update.esm";
import "./style.css";

const cssText = () =>
	Array.from(window.document.getElementsByTagName("link"), (link) =>
		link.sheet ? link.sheet.css : ""
	).join("\n");

it("should load a stylesheet that moved into a new initial chunk", (done) => {
	expect(cssText()).toMatch(/color:\s*red\b/);
	NEXT(
		update(done, true, () => {
			expect(cssText()).toMatch(/color:\s*blue\b/);
			expect(cssText()).not.toMatch(/color:\s*red\b/);
			done();
		})
	);
});

import.meta.webpackHot.accept();
