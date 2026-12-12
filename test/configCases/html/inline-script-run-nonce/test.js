const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

for (const name of ["classic.html", "module.html"]) {
	it(`should not merge inline scripts loaded with other attributes (${name})`, () => {
		const html = quoteAttributes(
			fs.readFileSync(path.resolve(__dirname, name), "utf-8")
		);
		const tags = html.match(/<script\b[^>]*>/g);
		// The third and fourth share a run; the others each start one.
		expect(tags).toHaveLength(6);
		expect(
			tags.slice(0, 4).map((tag) => (tag.match(/\bnonce="([^"]*)"/) || [])[1])
		).toEqual(["n0nce", undefined, "n0nce", "n0nce"]);
		expect(tags[3]).toMatch(/\bcrossorigin\b/);
		expect(tags.slice(0, 3).join("")).not.toMatch(/\bcrossorigin\b/);
		const sources = tags.map((tag) =>
			fs.readFileSync(
				path.resolve(__dirname, tag.match(/\bsrc="([^"]+)"/)[1]),
				"utf-8"
			)
		);
		expect(sources[1]).toContain("window.second");
		expect(sources[1]).not.toContain("window.first");
		expect(sources[2]).toContain("window.fourth");
		expect(sources[3]).toContain("window.fifth");
		// attribute values that join to the same text still part the run
		expect(sources[4]).toContain("window.sixth");
		expect(sources[4]).not.toContain("window.seventh");
		expect(sources[5]).toContain("window.seventh");
	});
}
