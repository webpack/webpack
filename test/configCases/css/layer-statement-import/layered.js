import "./layered.link.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

const css = fs
	.readFileSync(path.join(__dirname, "bundle3.css"), "utf8")
	.replace(/\/\*[^]*?\*\//g, "")
	.trim();

it("should write a statement in a named layer ahead of the remote import it precedes", () => {
	expect(css).toMatch(
		/^@layer foo\.a,\s*foo\.b;\s*@import url\("?https:\/\/example\.com\/lib\.css"?\) layer\(foo\);/
	);
	expect(css.lastIndexOf("@import")).toBeLessThan(css.indexOf("{"));
});
