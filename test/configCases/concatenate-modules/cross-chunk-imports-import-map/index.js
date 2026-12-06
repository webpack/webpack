const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

const BASE_URLS = [
	"/",
	"/app/",
	"https://cdn.example/assets/",
	// a map ignores an address that is no URL
	"./",
	`/assets/${__STATS__.children[__STATS_I__].hash}/`
];
const MAP_FILES = [
	"importmap.json",
	"maps/importmap.json",
	"importmap-2.json",
	"importmap-3.json",
	"importmap-4.json"
];

/**
 * Returns the output files of the chunks, keyed by chunk name.
 * @returns {Record<string, string>} the files
 */
const getFiles = () => {
	/** @type {Record<string, string>} */
	const files = {};
	for (const chunk of __STATS__.children[__STATS_I__].chunks) {
		files[chunk.names[0]] = chunk.files[0];
	}
	return files;
};

/**
 * Returns the source of an output file.
 * @param {string} file the file, relative to the output directory
 * @returns {string} the source
 */
const read = (file) => fs.readFileSync(path.join(__dirname, file), "utf8");

const baseUrl = BASE_URLS[__STATS_I__];
const { imports } = JSON.parse(read(MAP_FILES[__STATS_I__]));

it("should map the alias of each hashed chunk to its file", () => {
	const files = getFiles();
	const mapped = Object.keys(imports).map((key) => {
		expect(key.startsWith(baseUrl)).toBe(true);
		expect(imports[key]).not.toBe(key);
		return imports[key];
	});
	const hashed = Object.keys(files)
		.filter((name) => name !== "bundle")
		.map((name) => `${baseUrl}${files[name]}`);
	expect(mapped.sort()).toEqual(hashed.sort());
});

it("should import chunks only by aliases the import map resolves", () => {
	const files = getFiles();
	let count = 0;
	for (const name of Object.keys(files)) {
		if (name === "bundle") continue;
		const file = files[name];
		const pattern = /(?:from |import\()"(\.[^"]+\.mjs)"/g;
		let match;
		while ((match = pattern.exec(read(file))) !== null) {
			const target = path.posix.join(path.posix.dirname(file), match[1]);
			expect(imports).toHaveProperty([`${baseUrl}${target}`]);
			count++;
		}
	}
	// main and other import lib, a and b import shared
	expect(count).toBeGreaterThanOrEqual(4);
});

it("should load on-demand chunks by alias", () => {
	const files = getFiles();
	const runtime = read(files.main);
	for (const name of ["a", "b", "shared"]) {
		const file = `${baseUrl}${files[name]}`;
		const alias = Object.keys(imports).find((key) => imports[key] === file);
		const realParts = file.split(".");
		const aliasParts = alias.split(".");
		for (let i = 0; i < realParts.length; i++) {
			if (realParts[i] === aliasParts[i]) continue;
			expect(runtime).not.toContain(realParts[i]);
			expect(runtime).toContain(aliasParts[i]);
		}
	}
});

it("should link an on-demand chunk to the hashed entry it imports from", () => {
	const files = getFiles();
	const source = read(files.a);
	// a fixed public path lets the page load the entry from anywhere
	expect(source.includes("__webpack_linked_")).toBe(true);
	expect(/from "[^"]*main\./.test(source)).toBe(__STATS_I__ < 2);
});

if (__STATS_I__ === 3) {
	it("should leave out hints that would name an alias", () => {
		const runtime = read(getFiles().main);
		// a reassigned public path builds the hint from the id, which names the alias
		expect(runtime).not.toContain("document.createElement");
		// the startup prefetch still calls the handler, so it is a no-op
		expect(runtime).toContain("__webpack_require__.E(996)");
		expect(runtime).toMatch(/__webpack_require__\.F\.j = [^;]*\{\s*\}/);
	});
}
