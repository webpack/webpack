import pageSource from "./page.html";
import quoteAttributes from "../../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);

it("entities: should decode character references in attribute URLs before resolving", () => {
	// Original encoded URLs are all rewritten
	expect(page).not.toContain("im&#97;ge.png");
	expect(page).not.toContain("a&amp;b.png");
	expect(page).not.toContain("./image.png?x=1&amp;y=2");
	// References decoding to fragment-only or whitespace-only URLs are left alone
	// The minifier decodes the references and trims the whitespace-only URL
	if (process.env.WEBPACK_TEST_MINIMIZE) {
		expect(page).toContain('src="#foo"');
		expect(page).toMatch(/<img src(="")? alt="decodes to whitespace-only/);
	} else {
		expect(page).toContain('src="&num;foo"');
		expect(page).toContain('src="&#32;&#32;"');
	}
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});

it("entities: should treat entity-encoded whitespace as candidate separators in srcset", () => {
	// `&#32;` is a space after decoding, so the value is two candidates; the
	// URLs are rewritten in place while the entity text stays raw around them.
	expect(page).toMatch(
		process.env.WEBPACK_TEST_MINIMIZE
			? /srcset="[^"&]+\.png 1x,\s*[^"&]+\.png 2x" alt="entity-encoded/
			: /srcset="[^"&]+\.png&#32;1x,&#32;[^"&]+\.png 2x"/
	);
});

it("entities: should decode attribute values for filter comparisons", () => {
	// `rel="&#105;con"` decodes to `icon`, `name="twitter&#58;image"` to
	// `twitter:image` — both must pass the link/meta filters and resolve.
	// The minifier writes the decoded values
	expect(page).toMatch(/<link rel="(&#105;|i)con" href="[^"]+\.png">/);
	expect(page).toMatch(/<meta name="twitter(&#58;|:)image" content="[^"]+\.png">/);
	expect(page).not.toContain('href="./image.png"');
	expect(page).not.toContain('content="./image.png"');
});
