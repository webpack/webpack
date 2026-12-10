const fs = require("fs");
const path = require("path");

const quoteAttributes = require("../_helpers/quoteAttributes");
const page = require("./page.html");

const readFile = (name) =>
	fs.readFileSync(path.resolve(__dirname, name), "utf-8");

// `output.htmlFilename` defaults to `output.filename` with `.js` swapped for
// `.html`, mirroring the CSS pipeline. `[name]` resolves to the HTML source's
// basename, so two HTML modules in one chunk do not collide.
it("should emit page.html with rewritten URLs alongside the JS bundle", () => {
	const extracted = quoteAttributes(readFile("page.html"));
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(readFile("page.html")).toMatchSnapshot();
	}
	// URLs were rewritten — no original relative paths remain.
	expect(extracted).not.toContain('src="./entry.js"');
	expect(extracted).not.toContain('href="./icon.png"');
	expect(extracted).not.toContain('src="./image.png"');
	// `<script src>` was rewritten to the chunk URL.
	expect(extracted).toMatch(/<script src="entry\.js">/);
	// Asset URLs were rewritten to hashed filenames.
	expect(extracted).toMatch(/<link rel="icon" href="[a-f0-9]+\.png">/);
	expect(extracted).toMatch(/<img src="[a-f0-9]+\.png" alt="image">/);
});

it("should still expose the rewritten HTML as the module's default export", () => {
	expect(typeof page).toBe("string");
	// Same content as the emitted file.
	expect(page).toBe(readFile("page.html"));
});
