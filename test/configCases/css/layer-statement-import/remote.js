import "./remote.link.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

const css = fs
	.readFileSync(path.join(__dirname, "bundle1.css"), "utf8")
	.replace(/\/\*[^]*?\*\//g, "")
	.trim();

it("should write a layer statement ahead of the remote import it precedes", () => {
	expect(css).toMatch(
		/^@layer r1,\s*r2;\s*@import url\("?https:\/\/example\.com\/remote\.css"?\);/
	);
	expect(css.lastIndexOf("@import")).toBeLessThan(css.indexOf("{"));
});
