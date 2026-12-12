const fs = require("fs");
const path = require("path");

const pageSource = require("./page.html");
const quoteAttributes = require("../_helpers/quoteAttributes");
const page = quoteAttributes(pageSource);

// `import page` is typed loosely through the html module type; normalize once.
const pageContent = typeof page === "string" ? page : "";

// No `matchAll` — this bundle also runs on the Node 10 CI job.
const matches = (/** @type {RegExp} */ re) => pageContent.match(re) || [];

it("should bundle every executable JavaScript script type", () => {
	// One marker per spelling in the generated table, then no `type` and two
	// spellings matched on their trimmed, lowercased essence; a mis-routed one
	// leaves its own body inline and names itself in the failure.
	expect(matches(/window\.__t\d+/g)).toEqual([]);

	// The tags are adjacent, so they form runs — three of them, since the
	// `type="module"` tag defers where the classic ones block, and a run holds
	// one kind. Every body is in one of them.
	const urls = matches(/<script[^>]*\bsrc="([\w-]+\d*\.js)"/g);
	expect(urls).toHaveLength(3);
	const bundled = urls
		.map((url) => url.replace(/.*src="/, "").replace(/"$/, ""))
		.map((name) => fs.readFileSync(path.resolve(__dirname, name), "utf-8"))
		.join("\n");
	for (let i = 0; i < 21; i++) {
		expect(bundled).toMatch(new RegExp(`window\\.__t${i}\\s*=\\s*(?:true|!0)`));
	}
});

it("should leave a data block inline", () => {
	// Bundling one of these would run data as code.
	for (let i = 0; i < 7; i++) {
		expect(pageContent).toContain(`{"inline${i}":1}`);
	}
	expect(pageContent).toContain('<script type="application/ld+json">');
	expect(pageContent).toContain('<script type="importmap">');
	expect(pageContent).toContain('<script type="application/wasm">');
	// Only ASCII whitespace is trimmed off a type, never NBSP.
	// The minifier writes the no-break spaces out as characters
	if (process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageContent).toContain('<script type="\u00a0text/javascript">');
		expect(pageContent).toContain('<script type="module\u00a0">');
	} else {
		expect(pageContent).toContain('<script type="&nbsp;text/javascript">');
		expect(pageContent).toContain('<script type="module&#xA0;">');
	}
});
