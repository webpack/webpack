import html from "./page.html";

// The page updates as any module it reads does, through this accept.
import.meta.webpackHot.accept("./page.html");

it("should hot-update an HTML module that contains both inline <style> and inline <script>", (done) => {
	// Inline `<style>` bodies go through the CSS pipeline and the processed CSS is
	// inlined back into the rewritten HTML, so it appears verbatim. Inline `<script>`
	// bodies become their own data-URI entries, referenced only via `<script src=…>`.
	expect(html).toContain("<title>combined v1</title>");
	expect(html).toMatch(/color:\s*red\b/);
	expect(html).not.toMatch(/window\.__page_value__\s*=\s*["'`]v1/);
	expect(html).toMatch(/<script src="?[^"\s>]+\.js"?/);

	NEXT(
		require("../../update")(done, true, () => {
			const updated = require("./page.html");
			expect(updated).toContain("<title>combined v2</title>");
			expect(updated).toMatch(/color:\s*blue\b/);
			expect(updated).not.toMatch(/color:\s*red\b/);
			expect(updated).not.toContain("v1</title>");
			done();
		})
	);
});
