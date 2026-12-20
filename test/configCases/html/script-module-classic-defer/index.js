const pageSource = require("./page.html");
const quoteAttributes = require("../_helpers/quoteAttributes");
const page = quoteAttributes(pageSource);

const pageContent = typeof page === "string" ? page : "";

const scriptTags = () => pageContent.match(/<script[^>]*>/g) || [];

it("should keep a module script deferred when the chunk is a classic script", () => {
	const tags = scriptTags();
	expect(tags).toHaveLength(4);
	for (const tag of tags) expect(tag).not.toContain('type="module"');
	// A module script defers by default; the classic tag must say so.
	expect(tags[0]).toMatch(/^<script defer src="[^"]+\.js">$/);
	// `async` already decides when it runs, and `defer` is not repeated.
	expect(tags[1]).toMatch(/^<script async src="[^"]+\.js">$/);
	expect(tags[2]).toMatch(/^<script defer src="[^"]+\.js">$/);
	// The inline body is extracted to a chunk, which loads through `src`.
	expect(tags[3]).toMatch(/^<script src="[^"]+\.js" defer>$/);
});
