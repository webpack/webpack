import html from "./page.html";

// The page updates as any module it reads does, through this accept.
import.meta.webpackHot.accept("./page.html");

it("should hot-update an HTML module with a <script src> reference", (done) => {
	// `<script src="./external.js">` was rewritten to a chunk URL —
	// `external.js` itself is a separate entry chunk, not inlined into
	// the HTML string.
	expect(html).toContain("script src v1");
	expect(html).not.toContain("./external.js");
	expect(html).toMatch(/<script src="?[^"\s>]+\.js"?/);

	NEXT(
		require("../../update")(done, true, () => {
			// HMR succeeded for both modules: the HTML string is the v2 shape, proving the
			// page update with the new content was accepted, and the rewritten script src
			// keeps its shape since the chunk filename derives from a stable per-module hash.
			const updated = require("./page.html");
			expect(updated).toContain("script src v2");
			expect(updated).not.toContain("script src v1");
			expect(updated).toMatch(/<script src="?[^"\s>]+\.js"?/);
			done();
		})
	);
});
