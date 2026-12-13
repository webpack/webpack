const fs = require("fs");
const path = require("path");
const util = require("util");

// the ISO-8859-1 page is read as such only where the runtime decodes it
const decodesLatin1 = (() => {
	try {
		return new util.TextDecoder("iso-8859-1").encoding === "windows-1252";
	} catch (_err) {
		return false;
	}
})();

/**
 * @param {string} name the asset
 * @returns {Buffer} its bytes
 */
const read = (name) => fs.readFileSync(path.join(__dirname, name));

/**
 * @param {string} page the page
 * @param {string} file the script it loads
 * @returns {string} the tag loading it
 */
const tagOf = (page, file) => {
	const tag = page.match(
		new RegExp(
			`<script[^>]*src="?[^" >]*\\b${file.replace(".", "\\.")}"?[^>]*>`
		)
	);
	expect(tag).toBeTruthy();
	return tag[0];
};

const CHARSET = /\bcharset="?utf-8"?/;

// webpack writes scripts and stylesheets as UTF-8, and a page decodes a
// classic script or a stylesheet in its own encoding unless told otherwise;
// one in an ASCII-compatible encoding reads ASCII the same.
it("should mark what an ISO-8859-1 page loads only where it holds non-ASCII", () => {
	if (!decodesLatin1) return;
	const page = read("latin1.html").toString("latin1");
	expect(page).toContain("<title>café</title>");
	expect(tagOf(page, "latin1.js")).toMatch(CHARSET);
	expect(read("latin1.js").toString()).toContain("café");
	// the runtime is ASCII
	expect(tagOf(page, "runtime-latin1-1.js")).not.toMatch(/charset/);
	// a tag naming its own charset keeps it alone
	expect(tagOf(page, "own.js").match(/charset/g)).toHaveLength(1);
	// an inline script that imports is moved to a file of its own
	expect(tagOf(page, "latin11.js")).toMatch(CHARSET);
	expect(read("latin11.js").toString()).toContain("café");
	expect(read("latin1.css").toString()).toMatch(/^@charset "UTF-8";/);
	expect(read("lazy-latin1_css.chunk.css").toString()).not.toContain(
		"@charset"
	);
});

it("should minify an ISO-8859-1 page in its own encoding", () => {
	if (!decodesLatin1 || !__dirname.endsWith("min")) return;
	const page = read("latin1.html").toString("latin1");
	expect(page).toContain("<meta charset=iso-8859-1><title>café</title>");
	expect(page).toContain("<p>café");
});

it("should mark everything a UTF-16 page loads", () => {
	const bytes = read("utf16.html");
	expect([bytes[0], bytes[1]]).toEqual([0xff, 0xfe]);
	const page = bytes.toString("utf16le");
	expect(tagOf(page, "utf16.js")).toMatch(CHARSET);
	// a custom element runs nothing itself, so its chunks get real tags
	expect(tagOf(page, "runtime-utf16-0.js")).toMatch(CHARSET);
	expect(read("utf16.css").toString()).toMatch(/^@charset "UTF-8";/);
	// a UTF-16 page reads even ASCII as UTF-16, so minifying keeps the mark
	expect(read("lazy-utf16_css.chunk.css").toString()).toMatch(
		/^@charset "UTF-8";/
	);
});

it("should add nothing for a UTF-8 page", () => {
	const page = read("utf8.html").toString();
	expect(tagOf(page, "utf8.js")).not.toMatch(/charset/);
	expect(tagOf(page, "runtime-utf8-1.js")).not.toMatch(/charset/);
	expect(read("utf8.css").toString()).not.toContain("@charset");
	// a UTF-8 page reads its stylesheets as UTF-8, non-ASCII or not
	expect(read("lazy-utf8_css.chunk.css").toString()).toContain("café");
	expect(read("lazy-utf8_css.chunk.css").toString()).not.toContain("@charset");
});

it("should read a page and a stylesheet starting with a byte order mark as UTF-8", () => {
	expect([...read("bom.html").subarray(0, 3)]).toEqual([0xef, 0xbb, 0xbf]);
	const css = read("bom.css").toString();
	expect(css).toContain("café");
	// the stylesheet's own mark declares UTF-8, which the minifier drops
	// where the page loading it is in UTF-8
	if (__dirname.endsWith("min") || require("process").env.WEBPACK_TEST_MINIMIZE) {
		expect(css).not.toContain("@charset");
	} else {
		expect(css).toMatch(/^@charset "UTF-8";/);
	}
});

it("should mark a stylesheet pages in different encodings share", () => {
	const css = read("shared_css.chunk.css").toString();
	expect(css).toContain("café");
	expect(css.match(/@charset/g)).toEqual(["@charset"]);
	expect(css).toMatch(/^@charset "UTF-8";/);
});

it("should mark a stylesheet a page declaring no charset loads", () => {
	// such a page is read in a charset of the browser's choosing
	const css = read("undeclared.css").toString();
	expect(css).toContain("café");
	expect(css.match(/@charset/g)).toEqual(["@charset"]);
	expect(css).toMatch(/^@charset "UTF-8";/);
});

it("should name in the asset info the charset the pages read a file in", () => {
	const charsets = JSON.parse(read("charsets.json").toString());
	expect(charsets["utf8.html"]).toBe("utf-8");
	expect(charsets["utf8.css"]).toBe("utf-8");
	expect(charsets["lazy-utf8_css.chunk.css"]).toBe("utf-8");
	expect(charsets["bom.html"]).toBe("utf-8");
	expect(charsets["bom.css"]).toBe("utf-8");
	expect(charsets["utf16.css"]).toBe("utf-16le");
	expect(charsets["lazy-utf16_css.chunk.css"]).toBe("utf-16le");
	if (decodesLatin1) {
		expect(charsets["latin1.css"]).toBe("windows-1252");
		// an inline script that imports is moved to a file the page loads
		expect(charsets["latin11.js"]).toBe("windows-1252");
	}
	// pages in different encodings read it, so it names none
	expect(charsets["shared_css.chunk.css"]).toBeUndefined();
});

it("should write the mark of a UTF-16 page's stylesheet once", () => {
	for (const file of ["utf16.css", "lazy-utf16_css.chunk.css"]) {
		expect(read(file).toString().match(/@charset/g)).toHaveLength(1);
	}
});
