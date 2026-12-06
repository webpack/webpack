const fs = require("fs");
const path = require("path");

const readFile = (name) =>
	fs.readFileSync(path.resolve(__dirname, name), "utf-8");

const importMapOf = (html) => {
	const match = /<script type="importmap">([^<]*)<\/script>/.exec(html);
	expect(match).not.toBeNull();
	return { map: JSON.parse(match[1]), index: match.index };
};

const check = (page, pageUrl) => {
	const html = readFile(page);
	const { map, index } = importMapOf(html);
	expect(index).toBeLessThan(html.indexOf('<script type="module"'));
	const emitted = JSON.parse(readFile("importmap.json")).imports;
	const keys = Object.keys(map.imports);
	expect(keys).toHaveLength(Object.keys(emitted).length);
	expect(keys.length).toBeGreaterThan(0);
	for (const key of keys) {
		// the browser resolves map keys and addresses against the page URL
		const alias = new URL(key, pageUrl).pathname.slice(1);
		const file = new URL(map.imports[key], pageUrl).pathname.slice(1);
		expect(emitted[`./${alias}`]).toBe(`./${file}`);
		expect(fs.existsSync(path.resolve(__dirname, file))).toBe(true);
		expect(fs.existsSync(path.resolve(__dirname, alias))).toBe(false);
	}
};

it("should inject the import map into a page at the output root", () => {
	check("index.html", "https://example.com/index.html");
});

it("should resolve the import map from a page in a subdirectory", () => {
	check("pages/sub.html", "https://example.com/pages/sub.html");
});
