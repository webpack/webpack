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

it("should emit classic deferred sibling scripts for a module entry", () => {
	const tags = readTags("page.html");
	expect(tags).toHaveLength(2);
	for (const tag of tags) {
		expect(tag).not.toContain('type="module"');
		expect(tag).toMatch(/^<script defer src="[^"]+\.js">$/);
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
		"entry-adjacent-defer.html": { defer: true, async: false }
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
			expect(tag).toContain('src="');
		}
		expect(tags[0]).toMatch(/runtime\.js/);
	}
	expect(readTags("no-space-defer.html")[0]).toMatch(/src="[^"]+" defer/);
	expect(readTags("no-space.html")[0]).toMatch(/^<script defer src="/);
	expect(readTags("type-last.html")[0]).toMatch(/^<script async src="/);
	expect(readTags("nbsp.html")[0]).toMatch(/^<script defer src="/);
	for (const tag of readTags("entry-adjacent-async.html")) {
		expect(tag).toMatch(/^<script src="[^"]+\.js" async>$/);
		expect(tag).not.toContain('"async');
	}
	for (const tag of readTags("entry-adjacent-defer.html")) {
		expect(tag).toMatch(/^<script src="[^"]+\.js" defer>$/);
		expect(tag).not.toContain('"defer');
	}
	expect(readTags("attrs.html")[0]).not.toContain("sha384-authored");
});
