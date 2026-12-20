const fs = require("fs");
const path = require("path");

/**
 * @param {string} name the page's entry name
 * @returns {string} the emitted page
 */
const read = (name) =>
	fs.readFileSync(path.resolve(__dirname, `${name}.html`), "utf-8");

it("should keep text spelling an internal marker as text", () => {
	const html = read("text");
	expect(html).toContain(
		"<p id=inline>__WEBPACK_HTML_INLINE__746578742d30__css__END__</p>"
	);
	expect(html).toContain(
		"title=__WEBPACK_HTML_INLINE__746578742d30__javascript__END__>"
	);
	expect(html).toContain("<p id=asset>__WEBPACK_HTML_ASSET_URL__00__END__</p>");
	expect(html).toContain("<p id=auto>__WEBPACK_CSS_PUBLIC_PATH_AUTO__</p>");
	expect(html).toContain(
		'id=frame srcdoc="<p>__WEBPACK_HTML_ASSET_URL__00__END__"></iframe>'
	);	// after `&#`, where a reference would read the stand-in's first character
	expect(html).toContain(
		"<p id=reference>&#__WEBPACK_CSS_PUBLIC_PATH_AUTO__ &#x__WEBPACK_CSS_PUBLIC_PATH_AUTO__</p>"
	);
	expect(read("reference")).toContain(
		"<p id=reference>&#__WEBPACK_CSS_PUBLIC_PATH_AUTO__ &#X__WEBPACK_CSS_PUBLIC_PATH_AUTO__</p>"
	);
	expect(html).toContain("<p id=bogus>a</p>");
	expect(html).not.toContain("webpackhtmltext");
});

it("should keep a sheet's text spelling an internal marker inside the `<style>`", () => {
	const html = read("sheet");
	expect(html).toContain(
		'content:"</sty integrity=\\5F_WEBPACK_HTML_INTEGRITY__73686565742d30__javascript__END__le><b>bold</b>"'
	);
	expect(html.match(/<\/style/gi)).toHaveLength(1);
});

it("should keep a `<` in a URL it writes into an attribute escaped", () => {
	const html = read("noscript");
	expect(html).toContain('.svg?c=&lt;/noscript>&lt;b>bold&lt;/b>"></noscript>');
	expect(html).toMatch(/fill='url\("[^']+\.svg\?a=><b>bold<\/b>"\)'/);
});

it("should not inline into foreign content and keep `</noscript>` escaped", () => {
	const html = read("noscript");
	expect(html).toContain('<style>.closing{content:"<\\/noscript><b>bold</b>"}');
	expect(html.match(/<\/noscript/gi)).toHaveLength(2);
	// A MathML `<script>` is no script, so its `src` stays as written.
	expect(html).toContain("<math><script src=./plain.js></script></math>");
});

// the banner page is built everywhere but Windows, where its chunk name is no path
if (fs.existsSync(path.resolve(__dirname, "banner.html"))) {
	it("should keep a license banner's comment closed where it ends", () => {
		const html = read("banner");
		// no `<noscript>` on the page, so a raw template keeps `</noscript>` as written
		expect(html).toContain("String.raw`</noscript>`");
		expect(html).toContain("see a* /window.banner = 1;/*b.js.LICENSE.txt */");
	});
}

it("should escape a URL once per level of `srcdoc` it is written into", () => {
	const html = read("nested");
	expect(html).toContain(
		".svg?a=&amp;amp;amp;quot;&amp;amp;amp;gt;&amp;amp;amp;lt;b&amp;amp;amp;gt;bold"
	);
	expect(html).not.toContain("<b>");
});

it("should keep a sheet's `@charset` and overlapping markers as text", () => {
	const html = read("charset");
	expect(html).not.toMatch(/<b>/i);
	expect(html.match(/<\/style/gi)).toHaveLength(1);
	expect(html).toContain(
		'.overlap{content:"\\5F_WEBPACK_CSS_PUBLIC_PATH_AUTO\\5F_WEBPACK_CSS_PUBLIC_PATH_AUTO__"}'
	);
	expect(html).toContain(
		'.escaped{content:"\\5F_WEBPACK_CSS_PUBLIC_PATH_AUTO__"}'
	);
});

it("should keep text spelling an internal marker in a page exported to JavaScript", () => {
	require("./exported.js");
	expect(window.exportedPage).toBe(
		'<p>__WEBPACK_HTML_ASSET_URL__00__END__<p>__WEBPACK_CSS_PUBLIC_PATH_AUTO__<p title=__WEBPACK_HTML_ASSET_URL__00__END__>a</p>\n'
	);
});

it("should bundle a foreign script whose `<` is a comparison", () => {
	expect(read("foreign")).toContain("<svg><script href=foreign.js></script></svg>");
});

it("should read a foreign body holding a comment or CDATA section by its text", () => {
	const html = read("markup");
	expect(html).toMatch(/rect\{fill:url\([^)]+\.svg\)\}<\/style>/);
	expect(html).toContain("<script href=markup.js></script></svg>");
	const script = fs.readFileSync(path.resolve(__dirname, "markup.js"), "utf-8");
	expect(script).toContain(`window.markupRead="&amp;"`);
	expect(script).toContain("window.markupBoth=2");
});

it("should keep a frame's live template delimiter live and its escaped one escaped", () => {
	expect(read("frame")).toContain(
		'srcdoc="<p>{{live}} &#123;{literal}}</p><img src='
	);
});

it("should keep a foreign script asked to be inlined external", () => {
	expect(read("inline")).toContain("<svg><script href=inline.js></script></svg>");
});

it("should keep `</noscript>` escaped in a sheet inlined after page text spelling a marker", () => {
	const html = read("split");
	expect(html).toContain('content:"<\\/noscript><b>bold</b>"');
	expect(html.match(/<\/noscript/gi)).toHaveLength(1);
});

it("should keep the URL an element in a foreign script's body is rewritten to", () => {
	const html = read("markup");
	expect(html).toMatch(/<script href=markup\d*\.js><image href=[0-9a-f]+\.svg/);
	expect(html).not.toContain("./dot.svg");
});

it("should read a foreign sheet holding an element and keep the element", () => {
	const html = read("markup");
	expect(html).toMatch(/circle\{fill:url\([0-9a-f]+\.svg\)\}/);
	expect(html).toMatch(/<g id=inside/);
});

it("should keep text spelling a marker right after `<` as text", () => {
	const html = read("text");
	expect(html).toMatch(/<p id=angle>(?:<|&lt;)__WEBPACK_TEXT__>/);
	expect(html).not.toMatch(/__webpack_text__/);
});

it("should keep a literal template delimiter in a foreign sheet led by a comment", () => {
	expect(read("markup")).toContain('--token:"{{token}}"');
});

it("should keep an escaped template delimiter in a foreign sheet escaped beside a literal one in a comment", () => {
	expect(read("markup")).not.toContain('--escaped:"{{value}}"');
});

it("should keep a live template delimiter in a foreign sheet's CDATA section live", () => {
	const html = read("markup");
	expect(html).toContain('--cdata-live:"{{live}}"');
	expect(html).toContain('--cdata-literal:"&amp;#123;{literal}}"');
	// a delimiter only the section's end joins is none the page wrote
	expect(html).toContain('--span:"&#123;{span}}"');
});
