const fs = require("fs");
const path = require("path");
// `test.js` runs from the output directory, so load the helper from source
const quoteAttributes = require(
	path.resolve(__dirname, "../../../../configCases/html/_helpers/quoteAttributes.js")
);

it("should keep a converted module script decoded as UTF-8", () => {
	const page = quoteAttributes(fs.readFileSync(path.join(__dirname, "page.html"), "utf8"));
	// A module script is decoded as UTF-8 whatever the encoding of the page,
	// and a classic one follows the page unless it names its own charset.
	expect(page).not.toMatch(/\btype="module"/);
	// The minifier can write a chunk in ASCII, which then needs no charset
	const aIsAscii = !/[^\x00-\x7f]/.test(
		fs.readFileSync(path.join(__dirname, "a.js"), "utf8")
	);
	expect(page).toMatch(
		aIsAscii
			? /<script defer src="a\.js"><\/script>/
			: /<script charset="utf-8" defer src="a\.js"><\/script>/
	);
	expect(page).toMatch(/<script defer charset="UTF-8" src="b\.js"><\/script>/);
	// an ASCII chunk reads the same in the page's encoding
	expect(page).toMatch(/<script defer src="c\.js"><\/script>/);
});

it("should add nothing on a page that declares UTF-8", () => {
	const page = quoteAttributes(fs.readFileSync(path.join(__dirname, "utf8-page.html"), "utf8"));
	expect(page).not.toMatch(/\btype="module"/);
	expect(page).toMatch(/<script defer src="a\d*\.js"><\/script>/);
});
