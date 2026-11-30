import html from "./page.html";

let accepted = 0;
import.meta.webpackHot.accept("./page.html", () => {
	accepted++;
});

it("should run the importer's accept handler when an imported HTML string changes", (done) => {
	expect(html).toContain("version 1");
	NEXT(
		require("../../update")(done, true, () => {
			// The page no longer accepts itself, so its importer hears of the edit.
			expect(accepted).toBe(1);
			expect(html).toContain("version 2");
			done();
		})
	);
});
