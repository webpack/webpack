const fs = require("fs");
const path = require("path");

const pageSource = require("./page.html");
const quoteAttributes = require("../_helpers/quoteAttributes");
const page = quoteAttributes(pageSource);

// An IIFE after the bootstrap's or the license's leading comments
const IIFE = /^(?:\/\*[\s\S]*?\*\/\s*)*\(\(\)\s*=>\s*\{/;

const readChunk = (name) =>
	fs.readFileSync(path.resolve(__dirname, name), "utf-8");

// `require("./page.html")` always returns the HTML body as a string, but
// static analysis can't see through the HTML module type, so normalize
// once at the top so the rest of the file accesses a concrete string.
const pageContent = typeof page === "string" ? page : "";

// `String.prototype.matchAll` requires Node 12+, but this test stays on
// Node 10-compatible CJS so we collect all matches via a `regex.exec`
// loop with the `g` flag.
const collectMatches = (str, regex) => {
	const out = [];
	let m;
	while ((m = regex.exec(str)) !== null) out.push(m);
	return out;
};

it("should rewrite inline <script> tags and drop `type=module` when output.module is off", () => {
	expect(typeof page).toBe("string");
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageContent).toMatchSnapshot();
	}

	// The inline JS bodies were extracted into chunks.
	expect(pageContent).not.toContain("var greeting");
	expect(pageContent).not.toContain("var counter");
	expect(pageContent).not.toContain("__inlineModuleSum");

	// Classic inline `<script>` (no `type`) stays without a type attribute
	// — the auto type=module upgrade only runs when `output.module` is on.
	expect(pageContent).toMatch(
		/<script src="page\d*\.js"><\/script>/
	);
	// `type="text/javascript"` stays as-is (classic-compatible).
	expect(pageContent).toMatch(
		/<script src="page\d*\.js" type="text\/javascript"><\/script>/
	);
	// `type="module"` is REMOVED — the emitted chunk is a classic IIFE,
	// loading it under module semantics would be wrong.
	expect(pageContent).not.toMatch(/<script[^>]*\btype="module"/);
	// Non-executable types still flow through unchanged.
	expect(pageContent).toMatch(
		/<script type="application\/ld\+json">[\s\S]*<\/script>/
	);
});

it("should emit classic IIFE-wrapped chunks for inline <script> bodies", () => {
	// First executable inline script in document order is the classic
	// `<script>` with the `<b>hello</b>` body.
	const classicChunkName = pageContent.match(
		/<script src="(page\d*\.js)"><\/script>/
	)[1];
	// Not snapshotted: it leads its run, so it carries the runtime, whose
	// `hasOwnProperty` shorthand follows the Node the case runs under.
	const classicChunk = readChunk(classicChunkName);
	// Classic format: IIFE bootstrap wraps the runtime + entry module.
	expect(classicChunk).toMatch(IIFE);
	// The original inline JS is preserved inside the chunk.
	expect(classicChunk).toContain("<b>hello</b>");
	// The minifier drops comments and unused declarations and rewrites the rest
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(classicChunk).toContain("// webpackBootstrap");
		expect(classicChunk).toContain('console.log("<b>hello</b>")');
		expect(classicChunk).toContain('var greeting = "hi"');
	}
});

it("should emit IIFE-wrapped chunks for inline <script type=module> too (no output.module)", () => {
	// Without `output.module` a classic tag blocks the parser and a module tag
	// defers, so the run ends where the kinds meet and this body has a chunk of
	// its own — the second, after the classic body that precedes it.
	const chunkUrls = collectMatches(
		pageContent,
		/<script[^>]*\bsrc="(page\d*\.js)"/g
	).map((m) => m[1]);
	const moduleChunk = readChunk(chunkUrls[1]);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(moduleChunk).toMatchSnapshot();
	}
	// Chunk format follows `output.module` (off here) → IIFE wrap, regardless
	// of the original `<script type="module">` annotation.
	expect(moduleChunk).toMatch(IIFE);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(moduleChunk).toContain("// webpackBootstrap");
	}
	// The original ESM source still appears verbatim in the bundled chunk.
	expect(moduleChunk).toContain("__inlineModuleSum");
	expect(moduleChunk).toMatch(/\[1,\s*2,\s*3\]/);
});

it("should emit classic chunks for every inline-script body when output.module is off (mixed case)", () => {
	// Without `output.module` every inline-script chunk is classic, whatever
	// its tag said: an IIFE-wrapped leader, or a follower reusing the leader's
	// runtime through the `webpackChunk` push. Neither uses `import`/`export`.
	const allChunkUrls = collectMatches(
		pageContent,
		/<script[^>]*\bsrc="(page\d*\.js)"/g
	).map((m) => m[1]);
	expect(allChunkUrls).toHaveLength(3);
	const chunks = allChunkUrls.map(readChunk);
	// Each chunk is classic — either an IIFE leader or a `webpackChunk`
	// push follower.
	for (const chunk of chunks) {
		const isLeader =
			IIFE.test(chunk) &&
			(Boolean(process.env.WEBPACK_TEST_MINIMIZE) ||
				chunk.includes("// webpackBootstrap"));
		const isFollower = /self(?:\["webpackChunk"\]|\.webpackChunk)/.test(chunk);
		expect(isLeader || isFollower).toBe(true);
		expect(chunk).not.toMatch(/^import\s/m);
		expect(chunk).not.toMatch(/^export\s/m);
	}
});
