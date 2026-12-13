const fs = require("fs");
const path = require("path");

const pageSource = require("./page.html");
const quoteAttributes = require("../_helpers/quoteAttributes");
const page = quoteAttributes(pageSource);

// An IIFE after the bootstrap's or the license's leading comments
const IIFE = /^(?:\/\*[\s\S]*?\*\/\s*)*\(\(\)\s*=>\s*\{/;

const readChunk = (name) => fs.readFileSync(path.resolve(__dirname, name), "utf-8");

// `String.prototype.matchAll` requires Node 12+; this test runs on Node
// 10 too, so collect all matches via a `regex.exec` loop instead.
const collectMatches = (str, regex) => {
	const out = [];
	let m;
	while ((m = regex.exec(str)) !== null) out.push(m);
	return out;
};

it("should rewrite script src attributes without changing the type attribute when output.module is off", () => {
	expect(typeof page).toBe("string");
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
	// Original source paths were rewritten.
	expect(page).not.toContain('src="./entry.js"');
	expect(page).not.toContain('src="./other.js"');
	expect(page).not.toContain('src="./classic-typed.js"');
	expect(page).not.toContain('src="./module-entry.js"');
	// Classic <script src> (no type) stays without a type attribute — the
	// auto type=module upgrade only runs when output.module is enabled.
	expect(page).toMatch(/<script src="entry\.js">/);
	// type="text/javascript" stays as-is too (classic-compatible).
	expect(page).toMatch(
		/<script type="text\/javascript" src="classic-typed\.js">/
	);
	// type="module" is REMOVED — the emitted chunk is a classic IIFE,
	// loading it under module semantics would be wrong.
	expect(page).not.toMatch(/<script[^>]*\btype="module"/);
	// Non-executable types still flow through HtmlSourceDependency.
	expect(page).toMatch(/<script type="application\/ld\+json" src="[^"]+\.jsonld">/);
});

it("should emit classic IIFE-wrapped chunks for <script src>", () => {
	// The first classic <script src> chunk lives at entry.js.
	const classicChunkName = page.match(
		/<script src="(entry\.js)">/
	)[1];
	const classicChunk = readChunk(classicChunkName);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(classicChunk).toMatchSnapshot();
	}
	// Classic format: IIFE bootstrap wraps the runtime + entry module.
	expect(classicChunk).toMatch(IIFE);
	// CommonJS source flows through.
	expect(classicChunk).toMatch(/\bexports\s*=\s*["'`]first entry["'`]/);
	// The minifier drops comments and rewrites the code
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(classicChunk).toContain("// webpackBootstrap");
		expect(classicChunk).toContain('module.exports = "first entry";');
	}
});

it("should emit IIFE-wrapped chunks for <script type=module src> too (still valid as ES modules)", () => {
	// `type="module"` is dropped from the rewritten tag when
	// output.module is off, so we can't discriminate the module-origin
	// chunk by tag shape anymore — find it by file name instead, as the
	// minifier drops the unused export holding its text.
	const allChunkUrls = collectMatches(
		page,
		/<script[^>]*\bsrc="([\w-]+\.js)"/g
	).map((m) => m[1]);
	const moduleChunkUrl = allChunkUrls.find((url) => /^module-entry\./.test(url));
	const moduleChunk = moduleChunkUrl && readChunk(moduleChunkUrl);
	expect(moduleChunk).toBeDefined();
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(moduleChunk).toMatchSnapshot();
	}
	// Chunk format follows output.module (off here) → IIFE. Minified, the
	// chunk holds no code, as nothing in it has a side effect.
	expect(moduleChunk).not.toMatch(/(?:^|[;}])\s*(?:export|import)\b/);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(moduleChunk).toMatch(IIFE);
		expect(moduleChunk).toContain("// webpackBootstrap");
	}
});
