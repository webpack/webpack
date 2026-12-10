import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

/**
 * @returns {string[]} the document of each `srcdoc`, decoded, with its own unquoted attribute values quoted
 */
const srcdocs = () => {
	const srcdocRegExp = /srcdoc=(?:"([^"]*)"|'([^']*)')/g;
	const docs = [];
	let match;
	while ((match = srcdocRegExp.exec(page)) !== null) {
		const value = match[1] !== undefined ? match[1] : match[2];
		docs.push(
			quoteAttributes(
				value
					.replace(/&quot;/g, '"')
					.replace(/&#39;/g, "'")
					.replace(/&lt;/g, "<")
					.replace(/&gt;/g, ">")
					.replace(/&amp;/g, "&")
			)
		);
	}
	return docs;
};

it("iframe-srcdoc: should rewrite asset URLs inside <iframe srcdoc>", () => {
	expect(typeof page).toBe("string");
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}

	// No original (unresolved) asset URL survives.
	expect(page).not.toContain("./pixel.png");
	expect(page).not.toContain("./other.png");

	// Each document decoded, so the checks hold however the minifier escapes it
	const docs = srcdocs();
	expect(docs).toContain(`<img src="handled-pixel.png" alt="a'b&c">`);
	expect(docs.some((doc) => doc.startsWith("<p>hello <b>world</b>"))).toBe(true);
	expect(
		docs.some((doc) =>
			doc.includes("Formatting only, no assets & nothing to rewrite.")
		)
	).toBe(true);
	expect(docs).toContain('<img src="handled-pixel.png"><img src="handled-other.png">');
	expect(docs).toContain('<img src="handled-pixel.png">');
	expect(
		docs.some((doc) =>
			/^<div style="background:\s*url\(handled-pixel\.png\)">styled<\/div>$/.test(doc)
		)
	).toBe(true);
	expect(docs).toContain('<link rel="icon" href="handled-pixel.png">');
	expect(docs).toContain(
		'<img src="handled-pixel.png"><img src="https://cdn.test/x.png"><img src="//cdn.test/y.png">'
	);
	expect(
		docs.some((doc) =>
			/^<iframe srcdoc="<img src=(?:&quot;)?handled-pixel\.png(?:&quot;)?>">(?:<\/iframe>)?$/.test(doc)
		)
	).toBe(true);
	expect(
		docs.some((doc) =>
			/^<!DOCTYPE html>.*<link rel="icon" href="handled-pixel\.png">.*<img src="handled-other\.png">/i.test(
				doc
			)
		)
	).toBe(true);
	expect(docs).toContain("no assets here");

	// The exact escapes are the unminified printer's; the minifier reprints
	// each document, dropping its comments and optional tags.
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		// `src` is rewritten and the processed HTML re-escaped for the attribute,
		// exercising all three escapes: `"` -> `&quot;`, `'` -> `&#39;`, `&` -> `&amp;`.
		expect(page).toMatch(
			/srcdoc="<img src=&quot;handled-pixel\.png&quot; alt=&quot;a&#39;b&amp;c&quot;>"/
		);

		// Markup without assets passes through unchanged (idempotent).
		expect(page).toContain('srcdoc="<p>hello <b>world</b></p>"');

		// Formatting-only markup (tags but no asset token: no `=`, `url(`, `@import`)
		// is left verbatim and spins up no nested module — see the `__STATS__` check
		// below and `SRCDOC_ASSET_REGEXP` in HtmlParser.
		expect(page).toContain(
			'srcdoc="<article><h1>Heading</h1><p>Formatting only, no assets &amp; nothing to rewrite.</p></article>"'
		);

		// Multiple assets in one document are all rewritten.
		expect(page).toMatch(
			/srcdoc="<img src=&quot;handled-pixel\.png&quot;><img src=&quot;handled-other\.png&quot;>"/
		);

		// An entity inside the URL (`&#46;` = `.`) is decoded before resolving.
		expect(page).not.toContain("pixel&#46;png");
		expect(page).toMatch(/srcdoc="<img src=&quot;handled-pixel\.png&quot;>"/);

		// CSS `url()` inside a nested `style` attribute composes with the CSS
		// pipeline: the url is rewritten and the inner quotes re-escaped for srcdoc.
		expect(page).toMatch(
			/srcdoc="<div style=&quot;background: url\(handled-pixel\.png\)&quot;>styled<\/div>"/
		);

		// A single-quoted `srcdoc='...'` attribute is handled too.
		expect(page).toMatch(/srcdoc='<img src=&quot;handled-pixel\.png&quot;>'/);

		// Non-`img` asset references (here `<link href>`) are rewritten as well.
		expect(page).toMatch(
			/srcdoc="<link rel=&quot;icon&quot; href=&quot;handled-pixel\.png&quot;>"/
		);

		// URLs inside srcdoc go through the same pipeline as top-level HTML: a
		// resolvable asset is emitted/rewritten, while absolute and protocol-relative
		// URLs are kept as written, like a CSS `url()` to the same URL (delegated,
		// not special-cased).
		expect(page).toMatch(
			/srcdoc="<img src=&quot;handled-pixel\.png&quot;><img src=&quot;https:\/\/cdn\.test\/x\.png&quot;><img src=&quot;\/\/cdn\.test\/y\.png&quot;>"/
		);

		// Nested `<iframe srcdoc>` recurses; the multi-level escaping turns the inner
		// `&quot;` into `&amp;quot;` while the innermost asset is still rewritten.
		expect(page).toMatch(
			/srcdoc="<iframe srcdoc=&quot;<img src=&amp;quot;handled-pixel\.png&amp;quot;>&quot;>"/
		);

		// A full document (DOCTYPE + html/head/body, the canonical srcdoc form per
		// the HTML spec) is parsed in document mode; assets in head and body resolve.
		expect(page).toMatch(
			/srcdoc="<!DOCTYPE html><html><head><link rel=&quot;icon&quot; href=&quot;handled-pixel\.png&quot;><\/head><body><img src=&quot;handled-other\.png&quot;><\/body><\/html>"/
		);

		// The exact syntactic form the HTML spec defines for srcdoc (comments + ASCII
		// whitespace, an optional DOCTYPE, the `html` document element, more comments)
		// parses cleanly: comments and DOCTYPE are preserved, the inner asset resolves.
		expect(page).toMatch(
			/srcdoc="<!-- lead --> <!DOCTYPE html> <!-- mid --> <html><body><img src=&quot;handled-pixel\.png&quot;><\/body><\/html> <!-- trail -->"/
		);

		// Plain text (no markup) is left untouched — no nested module is spun up.
		expect(page).toContain('srcdoc="no assets here"');
	}
});

it("iframe-srcdoc: should not spin up a nested module for asset-free srcdoc markup", () => {
	const ids = __STATS__.modules.map((m) => m.identifier || m.name || "");

	// Positive control: `<img src="./pixel.png">` (an asset-bearing document)
	// IS turned into a nested `data:text/html` module.
	expect(ids).toContainEqual(
		expect.stringContaining(
			"data:text/html;base64,PGltZyBzcmM9Ii4vcGl4ZWwucG5nIj4="
		)
	);

	// `<p>hello <b>world</b></p>` rewrites to itself, so it must NOT become a
	// module (the pre-filter skips markup with no asset-bearing token).
	expect(ids).not.toContainEqual(
		expect.stringContaining(
			"data:text/html;base64,PHA+aGVsbG8gPGI+d29ybGQ8L2I+PC9wPg=="
		)
	);
});
