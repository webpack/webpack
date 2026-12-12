it("composes the SSR manifest and collected css into a rendered document", async () => {
	// render the page on the server; its async chunk pulls in the page's css
	const page = await import("./page.js");
	const html = page.render();

	// critical css collected during the server render
	const criticalCss = __webpack_css_server_styles__;

	if (typeof document !== "undefined") {
		// browser pass: css is applied to the DOM, the server registry stays empty
		expect(criticalCss).toBe("");
		return;
	}

	// SSR pass: the manifest tells us which client assets to preload for the page.
	// Use dynamic import (not require) so this works in the universal module bundle.
	const { readFileSync } = await import("fs");
	const { join } = await import("path");
	const manifest = JSON.parse(
		readFileSync(join(__STATS__.outputPath, "ssr-manifest.json"), "utf8")
	);

	const preloads = manifest["./page.js"]
		.filter((file) => file.endsWith(".mjs"))
		.map((file) => `<link rel="modulepreload" href="${file}">`)
		.join("");

	const doc = `<!doctype html><html><head>${preloads}<style>${criticalCss}</style></head><body>${html}</body></html>`;

	// the collected css is the page's stylesheet, inlined as critical css
	expect(criticalCss).toMatch(/rebeccapurple|#639\b/);
	// the manifest drove a modulepreload for the page's client chunk, rooted so it
	// resolves the same from any route rather than against the rendered page's URL
	expect(doc).toMatch(/<link rel="modulepreload" href="\/page_js[^"]*\.mjs">/);
	// the rendered markup and the inlined critical css are both in the document
	expect(doc).toContain("<style>");
	expect(doc).toMatch(/rebeccapurple|#639\b/);
	expect(doc).toContain(html);
});
