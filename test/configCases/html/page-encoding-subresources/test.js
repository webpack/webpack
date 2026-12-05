const fs = require("fs");
const path = require("path");

/**
 * @param {string} name the asset
 * @returns {Buffer} its bytes
 */
const read = (name) => fs.readFileSync(path.join(__dirname, name));

// webpack writes scripts and stylesheets as UTF-8, and a page decodes a
// classic script or a stylesheet in its own encoding unless told otherwise.
it("should mark what an ISO-8859-1 page loads as UTF-8", () => {
	const page = read("latin1.html").toString("latin1");
	expect(page).toContain("<title>café</title>");
	expect(page).toMatch(/<script charset="?utf-8"? src="?[^" >]*latin1\.js"?>/);
	expect(page).toMatch(
		/<script charset="?utf-8"? src="?[^" >]*runtime-latin1-1\.js"?>/
	);
	// a tag naming its own charset keeps it alone
	expect(page).toMatch(/<script charset="?utf-8"? src="?[^" >]*own\.js"?>/);
	// an inline script that imports is moved to a file of its own
	expect(page).toMatch(/<script src="?[^" >]*latin11\.js"? charset="?utf-8"?>/);
	expect(page.match(/charset/g).length).toBe(5);
	expect(read("latin11.js").toString()).toContain("caf\u00e9");
	expect(read("latin1.css").toString()).toMatch(/^@charset "UTF-8";/);
	expect(read("lazy-latin1_css.chunk.css").toString()).toMatch(
		/^@charset "UTF-8";/
	);
});

it("should mark what a UTF-16 page loads as UTF-8", () => {
	const bytes = read("utf16.html");
	expect([bytes[0], bytes[1]]).toEqual([0xff, 0xfe]);
	const page = bytes.toString("utf16le");
	expect(page).toMatch(/<script charset="?utf-8"? src="?[^" >]*utf16\.js"?>/);
	// a custom element runs nothing itself, so its chunks get real tags
	expect(page).toMatch(
		/<script src="?[^" >]*runtime-utf16-0\.js"? charset="?utf-8"?>/
	);
	expect(read("utf16.css").toString()).toMatch(/^@charset "UTF-8";/);
	expect(read("lazy-utf16_css.chunk.css").toString()).toMatch(
		/^@charset "UTF-8";/
	);
});

it("should add nothing for a UTF-8 page", () => {
	const page = read("utf8.html").toString();
	expect(page).toMatch(/<script src="?[^" >]*utf8\.js"?>/);
	expect(page.match(/charset/g).length).toBe(1);
	expect(read("utf8.css").toString()).not.toContain("@charset");
	expect(read("lazy-utf8_css.chunk.css").toString()).not.toContain("@charset");
});
