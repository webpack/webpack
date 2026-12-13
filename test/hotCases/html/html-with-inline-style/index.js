import html from "./page.html";

// The page updates as any module it reads does, through this accept.
import.meta.webpackHot.accept("./page.html");

it("should hot-update an HTML module whose inline <style> body changed", (done) => {
	expect(html).toMatch(/color:\s*red\b/);
	expect(html).not.toMatch(/color:\s*blue\b/);

	NEXT(
		require("../../update")(done, true, () => {
			// The inline `<style>` body is reparsed at HTML parse time and the new CSS text is
			// inlined into the rewritten HTML the JS shim exports. The update is
			// accepted, so re-requiring returns the updated string.
			const updated = require("./page.html");
			expect(updated).toMatch(/color:\s*blue\b/);
			expect(updated).not.toMatch(/color:\s*red\b/);
			done();
		})
	);
});
