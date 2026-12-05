const fs = require("fs");
const path = require("path");

const read = (name) => fs.readFileSync(path.join(__dirname, name), "utf8");

it("should resolve the mark inside an escaped srcdoc", () => {
	const html = read("srcdoc.html");
	expect(html).not.toContain("__WEBPACK_HTML_CHARSET__");
	expect(html.match(/charset=&quot;utf-8&quot;/g)).toHaveLength(1);
	expect(html).toContain("<script charset=&quot;utf-8&quot; defer src=&quot;frame.js&quot;>");
});

it("should mark a script with an ESC byte", () => {
	const html = read("esc.html");
	expect(html).toContain('<script charset="utf-8" src="esc.js">');
	expect(html).toContain('<script src="ascii.js">');
});

it("should keep the mark in a page held as a string", () => {
	expect(read("held.js")).toMatch(/<script charset=\\"utf-8\\" src=\\"ascii\d*\.js\\">/);
});

it("should mark a stylesheet with an ESC byte", () => {
	const html = read("esc.html");
	const files = html.match(/href="[^"]+\.css"/g).map((m) => m.slice(6, -1));
	const marked = files.filter((file) => read(file).startsWith("@charset"));
	expect(files).toHaveLength(2);
	expect(marked).toHaveLength(1);
	expect(read(marked[0])).toContain("\u001b$B");
});
