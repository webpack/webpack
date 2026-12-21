const fs = require("fs");
const path = require("path");

/**
 * Reads the opening script tags of an emitted page.
 * @param {string} name the page file's name
 * @returns {string[]} its `<script ...>` opening tags
 */
const readTags = (name) =>
	fs
		.readFileSync(path.resolve(__dirname, name), "utf-8")
		.match(/<script\b[^>]*>/g) || [];

/**
 * Normalizes the optional quotes around a script source.
 * @param {string} tag a script opening tag
 * @returns {string} the tag with an unquoted source
 */
const unquoteSource = (tag) =>
	tag.replace(/([\t\n\f\r ])src="([^"]+)"/, "$1src=$2");

it("should emit classic deferred sibling scripts for a module entry", () => {
	const tags = readTags("page.html");
	expect(tags).toHaveLength(2);
	for (const tag of tags) {
		expect(tag).not.toContain('type="module"');
		expect(unquoteSource(tag)).toMatch(/^<script defer src=[^ >]+\.js>$/);
	}
	expect(tags[0]).toMatch(/runtime\.js/);
});

it("should keep attributes separated when a classic sibling drops type", () => {
	const pages = {
		"no-space-defer.html": { defer: true, async: false },
		"no-space.html": { defer: true, async: false },
		"type-last.html": { defer: false, async: true },
		"attrs.html": { defer: true, async: false },
		"nbsp.html": { defer: true, async: false },
		"entry-adjacent-async.html": { defer: false, async: true },
		"entry-adjacent-defer.html": { defer: true, async: false },
		"slash-async.html": { defer: false, async: true },
		"slash-defer.html": { defer: true, async: false }
	};
	for (const [name, expected] of Object.entries(pages)) {
		const tags = readTags(name);
		expect(tags).toHaveLength(2);
		for (const tag of tags) {
			expect(tag).not.toContain("type=");
			expect(tag).not.toContain("<scriptsrc");
			expect(tag).not.toContain("defersrc");
			expect(tag).toMatch(
				/^<script(?: [a-z-]+(?:=(?:"[^"]*"|[^\t\n\f\r "'=<>`]+))?)+>$/
			);
			expect((tag.match(/[\t\n\f\r ]defer(?=[\t\n\f\r >])/g) || []).length).toBe(
				expected.defer ? 1 : 0
			);
			expect((tag.match(/[\t\n\f\r ]async(?=[\t\n\f\r >])/g) || []).length).toBe(
				expected.async ? 1 : 0
			);
			expect(unquoteSource(tag)).toContain("src=");
		}
		expect(tags[0]).toMatch(/runtime\.js/);
	}
	expect(unquoteSource(readTags("no-space-defer.html")[0])).toMatch(/src=[^ >]+ defer/);
	expect(unquoteSource(readTags("no-space.html")[0])).toMatch(/^<script defer src=/);
	expect(unquoteSource(readTags("type-last.html")[0])).toMatch(/^<script async src=/);
	expect(unquoteSource(readTags("nbsp.html")[0])).toMatch(/^<script defer src=/);
	for (const tag of readTags("entry-adjacent-async.html")) {
		expect(unquoteSource(tag)).toMatch(/^<script src=[^ >]+\.js async>$/);
		expect(tag).not.toContain('"async');
	}
	for (const tag of readTags("entry-adjacent-defer.html")) {
		expect(unquoteSource(tag)).toMatch(/^<script src=[^ >]+\.js defer>$/);
		expect(tag).not.toContain('"defer');
	}
	expect(readTags("attrs.html")[0]).not.toContain("sha384-authored");
});

it("should preserve an unquoted URL ending in a slash in both tags", () => {
	for (const file of ["slash-async.html", "slash-defer.html"]) {
		const tags = readTags(file);
		expect(tags).toHaveLength(2);
		for (const tag of tags) expect(tag).toMatch(/ data-base=\/app\/(?=[\t\n\f\r >])/);
	}
});
