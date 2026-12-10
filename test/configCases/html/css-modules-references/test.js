const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

const read = (name) =>
	fs.readFileSync(path.resolve(__dirname, name), "utf-8");
const raw = read("page.html");
const page = quoteAttributes(raw);
const body = page.slice(page.indexOf("<body"));

it("should name an inline module after its page in development", () => {
	expect(page).toMatch(/\.page_html-style-1-btn\s*\{\s*color:\s*red[;}]/);
	// The minifier writes `white` as `#fff`
	expect(page).toMatch(/\.page_html-style-2-btn\s*\{\s*color:\s*(?:white|#fff)[;}]/);
	expect(page).not.toMatch(/data_text_css/);
});

it("should read a named module only through its name", () => {
	expect(body).toContain(
		'<button class="page_html-style-1-btn page_html-style-2-btn theme_module_css-title theme_module_css-btn card.missing other.x a.b">one</button>'
	);
	expect(body).toContain('<label for="page_html-style-2-field">two</label>');
	expect(body).toContain(
		'<input id="page_html-style-2-field" aria-describedby="page_html-style-1-help page_html-style-2-field">'
	);
	expect(body).toContain('<a href="#page_html-style-2-field">three</a>');
});

it("should rewrite interestfor", () => {
	expect(body).toContain(
		'<div id="page_html-style-1-help" interestfor="page_html-style-1-help">four</div>'
	);
});

it("should not let a <template> id keep a fragment from its decoded target", () => {
	// The template is inert, so its literal `%68elp` is no target: the link
	// decodes to `help`, which is scoped.
	expect(body).toContain('<a href="#page_html-style-1-help">five</a>');
	// The template's own values are still rewritten.
	expect(body).toContain('<div id="%68elp" class="page_html-style-1-btn">');
});

it("should rewrite url(#id) references", () => {
	// The minifier quotes a value holding `"` with `'` instead of `&quot;`
	expect(body).toContain(
		process.env.WEBPACK_TEST_MINIMIZE
			? `<circle fill="url(#page_html-style-1-grad)" stroke="red" clip-path="url('#page_html-style-1-clip')" mask="url(#unknown)" filter='URL( "#page_html-style-1-grad" )'>`
			: `<circle fill="url(#page_html-style-1-grad)" stroke="red" clip-path="url('#page_html-style-1-clip')" mask="url(#unknown)" filter="URL( &quot;#page_html-style-1-grad&quot; )">`
	);
	expect(body).toContain('<rect fill="freeze">');
});

it("should rewrite the ids SMIL timings name", () => {
	expect(body).toContain(
		'<animate begin="page_html-style-1-help.click; 2s; page_html-style-1-primary.end+1s; page_html-style-2-field.mouseover" end="1.5s; page_html-style-1-help.repeat(2)">'
	);
});

it("should rewrite the fragment of a link to the page's own file", () => {
	expect(body).toContain('<a href="page.html#page_html-style-1-help">self-1</a>');
	expect(body).toContain(
		'<a href="./page.html#page_html-style-2-field">self-2</a>'
	);
	expect(body).toContain('<a href="page.html#page_html-style-1-help">self-3</a>');
	// The minifier drops the quotes, which `quoteAttributes` writes back as `"`
	expect(body).toContain(
		process.env.WEBPACK_TEST_MINIMIZE
			? '<a href="page.html#page_html-style-1-help">self-4</a>'
			: "<a href='page.html#page_html-style-1-help'>self-4</a>"
	);
	// An unquoted value is scoped in place, writing a character reference for
	// what it cannot hold.
	expect(raw).toContain("<a href=page.html#page_html-style-1-help>self-5</a>");
	// The minifier decodes the reference, so the value needs its quotes back
	if (process.env.WEBPACK_TEST_MINIMIZE) {
		expect(body).toContain('<a href="page.html#page_html-style-1-a>b">self-14</a>');
	} else {
		expect(raw).toContain(
			"<a href=page.html#page_html-style-1-a&#62;b>self-14</a>"
		);
	}
	// A query, another page, another origin and a root-relative path stay as
	// written.
	expect(body).toContain('<a href="page.html?x=1#help">self-6</a>');
	expect(body).toContain('<a href="other.html#help">self-7</a>');
	expect(body).toContain(
		'<a href="https://example.com/page.html#help">self-8</a>'
	);
	expect(body).toContain('<a href="/page.html#help">self-9</a>');
	// A URL's leading whitespace is no part of it, so the minifier drops it.
	expect(body).toMatch(
		/<a href=" ?page\.html#page_html-style-1-help">self-10<\/a>/
	);
	// No value, or one that doesn't decode: nothing to scope.
	expect(body).toContain("<a href>self-11</a>");
	expect(body).toContain('<a href="page%ZZ.html#help">self-12</a>');
	// A link a source rule extracts points at the emitted copy instead.
	expect(body).toMatch(/<a data-asset href="[\da-f]+\.html#help">self-13<\/a>/);

});

it("should read ./ as a link to an index.html, on a page that finds its names again", () => {
	const index = quoteAttributes(read("index.html"));
	expect(index).toContain('<a href="./#by-rule_css-target">two</a>');
	expect(index).toContain('<a href="index.html#by-rule_css-target">three</a>');
	expect(index).toContain('<a href="./index.html#by-rule_css-target">four</a>');
	expect(index).toContain('<a href="#by-rule_css-target">five</a>');
});

it("should leave a self-link of a page requested with a query as written", () => {
	const query = quoteAttributes(read("query.html"));
	expect(query).toMatch(/#query_html_v_1-style-1-help\s*\{\s*color:\s*teal;?\s*\}/);
	expect(query).toContain('<a href="query.html#help">one</a>');
});

it("should scope a page whose only reference is a self-link", () => {
	expect(quoteAttributes(read("only-self.html"))).toContain(
		'<a href="only-self.html#only-self_html-style-1-help">one</a>'
	);
});

it("should leave a link to the page's file under a <base> as written", () => {
	const base = quoteAttributes(read("base.html"));
	expect(base).toContain('<div id="base_html-style-1-help">one</div>');
	expect(base).toContain('<a href="base.html#help">two</a>');
	// A `webpackIgnore`d `<base>` still redirects the link.
	const ignored = quoteAttributes(read("ignored-base.html"));
	expect(ignored).toContain('<div id="ignored-base_html-style-1-help">one</div>');
	expect(ignored).toContain('<a href="ignored-base.html#help">two</a>');
});

it("should rewrite the attributes an option adds", () => {
	expect(body).toContain(
		'<div data-target="page_html-style-1-help" data-classes="page_html-style-1-btn page_html-style-1-primary page_html-style-1-base" data-link="#page_html-style-1-help" data-refs="page_html-style-1-help page_html-style-2-field" data-paint="url(#page_html-style-1-grad)" data-other="help">six</div>'
	);
});

it("should find a page's names again as its parse did", () => {
	const rescan = quoteAttributes(read("rescan.html"));
	expect(rescan).toContain(
		'<div class="by-rule_css-ruled" id="by-rule_css-target" data-target="by-rule_css-target">one</div>'
	);
	// `webpackIgnore` keeps an element as written.
	expect(rescan).toContain('<div class="ruled">two</div>');
	// The template's literal id is still no target.
	expect(rescan).toContain('<a href="#by-rule_css-help">three</a>');
	expect(rescan).toContain('<a href="#by-rule_css-help">four</a>');
});

it("should find a fragment page's names again in its context", () => {
	const fragment = quoteAttributes(read("fragment.html"));
	expect(fragment).toContain(
		'<tr><td class="by-rule_css-ruled" data-target="by-rule_css-target">one</td></tr>'
	);
});

it("should generate the pages", () => {
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(raw).toMatchSnapshot("page");
	}
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(read("rescan.html")).toMatchSnapshot("rescan");
	}
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(read("fragment.html")).toMatchSnapshot("fragment");
	}
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(read("index.html")).toMatchSnapshot("index");
	}
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(read("base.html")).toMatchSnapshot("base");
	}
});
