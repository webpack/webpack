import html from "./page.html";

// The page updates as any module it reads does, through this accept.
import.meta.webpackHot.accept("./page.html");

it("should hot-update an HTML module imported as a string", (done) => {
	expect(typeof html).toBe("string");
	expect(html).toContain("version 1");

	// The accepted update re-evaluates the JS shim, so the module cache exposes
	// the new string; the test reads it back with `require` below.
	NEXT(
		require("../../update")(done, true, () => {
			const updated = require("./page.html");
			expect(updated).toContain("version 2");

			NEXT(
				require("../../update")(done, true, () => {
					const updated2 = require("./page.html");
					expect(updated2).toContain("version 3");
					done();
				})
			);
		})
	);
});
