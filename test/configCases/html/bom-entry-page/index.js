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
