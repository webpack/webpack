const fs = require("fs");
const path = require("path");
const vm = require("vm");
const acorn = require("acorn");

const page = fs
	.readFileSync(path.resolve(__dirname, "page.html"))
	.toString("utf-8");

// An end tag takes anything after the name, so `</script foo>` closes one too.
const SCRIPT_REGEXP = /<script\b[^>]*>([\s\S]*?)<\/script(?:[\s/][^>]*)?>/gi;
const SCRIPT_OPEN_REGEXP = /<script\b/gi;

// Read with `exec`: the harness runs this bundle on the Node baseline, which
// has no `String.prototype.matchAll`.
const bodies = [];
for (
	let match = SCRIPT_REGEXP.exec(page);
	match !== null;
	match = SCRIPT_REGEXP.exec(page)
) {
	bodies.push(match[1]);
}

// `output.html.inline` leaves a sentinel where each chunk's code goes and swaps
// it in after the print, so the printer reads a stand-in rather than JavaScript.
it("declines a run whose bodies the print does not itself write", () => {
	expect(page.match(SCRIPT_OPEN_REGEXP)).toHaveLength(2);
	expect(bodies).toHaveLength(2);
});

it("keeps both chunks' code", () => {
	expect(bodies.join("\n")).toContain("webpackChunk");
	expect(bodies.join("\n")).toContain("console.log");
});

// Folding the sentinels handed the JavaScript minifier a pair of identifiers,
// which it joined with a `,` — leaving each chunk either side of one.
it("emits a page whose every script parses", () => {
	for (const body of bodies) {
		expect(() =>
			acorn.parse(body, { ecmaVersion: "latest", sourceType: "script" })
		).not.toThrow();
	}
});

// The entry chunk opens with one, and a fold would leave it behind the runtime
// where it is a plain string rather than a directive; a license banner may precede it.
it("leaves the entry chunk's `use strict` where it is a directive", () => {
	const entry = bodies.find((body) => body.includes("console.log"));
	const afterBanner = entry.replace(/^\s*\/\*[\s\S]*?\*\//, "").trimStart();
	expect(afterBanner.startsWith('"use strict"')).toBe(true);
});

// The minimizer renders these bodies itself, and still each merged one is whole.
it("merges the scripts a page carries itself, except where names clash", () => {
	const html = fs
		.readFileSync(path.resolve(__dirname, "static.html"))
		.toString("utf-8");
	const merged = html
		.split("<script>")
		.slice(1)
		.map((part) => part.slice(0, part.indexOf("</script>")));

	expect(new Function(`${merged[0]};return order;`)()).toEqual([
		"first",
		"second"
	]);
	expect(merged[1]).toContain("clash");
	expect(merged[2]).toContain("clash");

	// Each classic script gets its own global declaration instantiation.
	// Earlier calls and global-object reads must not observe later declarations.
	/** @type {(string | number | boolean)[]} */
	const results = [];
	const context = vm.createContext({ results });
	for (const body of merged.slice(3)) vm.runInContext(body, context);
	expect(results).toEqual(["undefined", 7, false, 7, 1, 2, false, 3]);
	expect(merged).toHaveLength(11);
});
