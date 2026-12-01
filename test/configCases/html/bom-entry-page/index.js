const fs = require("fs");
const path = require("path");

// No `<meta charset>`: the byte order mark alone tells a browser the page is UTF-8.
it("should keep the UTF-8 byte order mark of an emitted page", () => {
	const bytes = fs.readFileSync(path.join(__dirname, "page.html"));
	expect([bytes[0], bytes[1], bytes[2]]).toEqual([0xef, 0xbb, 0xbf]);
	const text = bytes.toString("utf8", 3);
	expect(text.charCodeAt(0)).not.toBe(0xfeff);
	expect(text).toContain("<title>été</title>");
	expect(text).toContain("<p>中文</p>");
});

for (const realContentHash of [true, false]) {
	it(`should give the byte order mark its own content hash (realContentHash: ${realContentHash})`, () => {
		const hashes = {};
		for (const file of fs.readdirSync(__dirname)) {
			const match = /^(true|false)-(page|plain)\.([0-9a-f]+)\.html$/.exec(file);
			if (match && match[1] === String(realContentHash)) {
				hashes[match[2]] = match[3];
			}
		}
		expect(Object.keys(hashes).sort()).toEqual(["page", "plain"]);
		expect(hashes.page).not.toBe(hashes.plain);
		const bytes = fs.readFileSync(
			path.join(__dirname, `${realContentHash}-page.${hashes.page}.html`)
		);
		expect([bytes[0], bytes[1], bytes[2]]).toEqual([0xef, 0xbb, 0xbf]);
	});
}
