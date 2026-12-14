const fs = require("fs");
const path = require("path");

const URL_REGEXP = /(?<=\b(?:src|href)=["']?)[^"'\s>]+/g;
const read = (name) => fs.readFileSync(path.resolve(__dirname, name), "utf-8");
const emitted = () =>
	JSON.parse(read("stats.json")).assets.map((asset) => asset.name);
const entrypoints = () => JSON.parse(read("stats.json")).entrypoints;
const url = (chunk, extension) => `${chunk}%2550.${extension}`;
const urls = (text) => text.match(URL_REGEXP) || [];

it("should write urls a browser resolves to the emitted files", () => {
	const owners = [
		...emitted()
			.filter((file) => file.endsWith(".html"))
			.map((file) => [file, urls(read(file))]),
		...Object.keys(entrypoints()).map((name) => [
			`entrypoint ${name}`,
			(entrypoints()[name].resourceHints || []).map((hint) => hint.href)
		])
	];
	const missing = owners
		.map(([owner, list]) =>
			list
				.filter((href) => !emitted().includes(decodeURIComponent(href)))
				.map((href) => `${owner} requests ${decodeURIComponent(href)}`)
		)
		.reduce((all, part) => all.concat(part), []);
	expect(missing).toEqual([]);
});

it("should escape the percent sign in the urls of a page", () => {
	expect(urls(read("page%50.html"))).toEqual(
		expect.arrayContaining([
			url("runtime", "js"),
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
	expect(files).not.toContain(url("app", "js"));
	expect(files).not.toContain(`app%${2550}%50.css`);
});

it("should escape the file names in the resource hints of the stats", () => {
	const hints = entrypoints().app.resourceHints.map((hint) => hint.href);
	expect(hints).toEqual(
		expect.arrayContaining([url("runtime", "js"), url("shared", "js")])
	);
});
