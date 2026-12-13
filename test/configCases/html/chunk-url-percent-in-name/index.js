const fs = require("fs");
const path = require("path");

const URL_REGEXP = /(?<=\b(?:src|href)=["']?)[^"'\s>]+/g;
const read = (name) => fs.readFileSync(path.resolve(__dirname, name), "utf-8");
const emitted = () =>
	JSON.parse(read("stats.json")).assets.map((asset) => asset.name);
const url = (chunk, extension) => `${chunk}%2550.${extension}`;
const urls = (text) => text.match(URL_REGEXP) || [];

it("should write urls a browser resolves to the emitted files", () => {
	const missing = emitted()
		.filter((file) => file.endsWith(".html"))
		.map((page) =>
			urls(read(page))
				.filter((href) => !emitted().includes(decodeURIComponent(href)))
				.map((href) => `${page} requests ${decodeURIComponent(href)}`)
		)
		.reduce((all, part) => all.concat(part), []);
	expect(missing).toEqual([]);
});

it("should escape the percent sign in the urls of a page", () => {
	expect(urls(read("page%50.html"))).toEqual(
		expect.arrayContaining([
			url("shared", "js"),
			url("app", "js"),
			url("app", "css"),
			url("shared", "css"),
			url("other", "html")
		])
	);
	expect(urls(read("other%50.html"))).toContain(url("page", "html"));
});

it("should keep a chunk one page inlines while another loads it by url", () => {
	const inlined = read("inlined%50.html");
	expect(inlined).not.toMatch(/<script[^>]*\bsrc=/);
	expect(inlined).not.toMatch(/<link[^>]*\bhref=/);
	expect(inlined).toContain('console.log("shared")');
	expect(inlined).toContain(".shared");
	const files = emitted();
	const loaded = urls(read("page%50.html")).map(decodeURIComponent);
	expect(loaded.length).toBeGreaterThan(0);
	expect(files).toEqual(expect.arrayContaining(loaded));
	expect(files.filter((name) => name.startsWith("inlined-app"))).toEqual([]);
});
