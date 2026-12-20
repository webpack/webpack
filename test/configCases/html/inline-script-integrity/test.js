const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

const sha384 = (file) =>
	`sha384-${crypto
		.createHash("sha384")
		.update(fs.readFileSync(path.resolve(__dirname, file)))
		.digest("base64")}`;

for (const name of ["classic.html", "module.html"]) {
	it(`should give an extracted inline script the chunk's integrity (${name})`, () => {
		const html = quoteAttributes(
			fs.readFileSync(path.resolve(__dirname, name), "utf-8")
		);
		const tags = html.match(/<script\b[^>]*>/g);
		expect(tags.length).toBeGreaterThanOrEqual(1);
		for (const tag of tags) {
			const src = tag.match(/\bsrc="([^"]+)"/)[1];
			const integrity = tag.match(/\bintegrity="([^"]+)"/g);
			expect(integrity).toHaveLength(1);
			expect(integrity[0]).toBe(`integrity="${sha384(src)}"`);
			expect(tag.match(/\bcrossorigin=/g)).toHaveLength(1);
		}
		// The tag's own `integrity` is replaced, and its own `crossorigin` wins
		// (module output runs every inline script in one chunk).
		expect(html).not.toContain("authorValue");
		if (name === "classic.html") {
			expect(html).toMatch(/<script\b[^>]*crossorigin="use-credentials"[^>]*>/);
			expect(
				tags.filter((tag) => tag.includes('crossorigin="anonymous"'))
			).toHaveLength(tags.length - 1);
		}
	});
}
