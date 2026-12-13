import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("style-tag: should process inline <style> tags through the CSS pipeline", () => {
	expect(typeof page).toBe("string");
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}

	// Original CSS selectors still appear in the output (CSS pipeline
	// passes them through unchanged, only resolving url() references).
	expect(page).toContain(".foo");
	expect(page).toContain(".bar");
	expect(page).toContain(".baz");
	expect(page).toContain("body");

	// `url("./pixel.png")` got rewritten to an asset URL.
	expect(page).not.toContain('url("./pixel.png")');
	expect(page).toMatch(/url\(handled-pixel\.png\)/);

	// `<style type="text/foo">` content is left as-is.
	expect(page).toContain("this stays");

	// Non-ASCII CSS round-trips intact — the inline body is base64-encoded
	// as UTF-8 into the data URI, so `decodeDataURI` reconstructs it
	// without the ASCII-truncation mojibake an URL-encoded body would hit.
	expect(page).toMatch(/content:\s*"café →"/);

	// The original `<style>` tag wrappers survive — the close-tag count
	// matches the four `<style>` openings.
	expect((page.match(/<style[^>]*>/g) || []).length).toBe(4);
	expect((page.match(/<\/style>/g) || []).length).toBe(4);

	// The CSS-typed style tags (1, 2, 4) are routed through the CSS pipeline and emit
	// a `data:text/css;base64,…` source-comment header. Style 3, `type="text/foo"`,
	// stays raw, so the marker shows up three times.
	const cssHeaderCount = (page.match(/css data:text\/css;base64,/g) || [])
		.length;
	expect(cssHeaderCount).toBe(3);
});
