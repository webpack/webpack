import "./order-root.link.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

const css = fs
	.readFileSync(path.join(__dirname, "bundle2.css"), "utf8")
	.replace(/\/\*[^]*?\*\//g, "")
	.trim();

it("should keep earlier layer statements ahead of a hoisted one", () => {
	expect(css).toMatch(
		/^@layer oa,\s*ob;\s*@layer ob,\s*oa;\s*@import url\("?https:\/\/example\.com\/order\.css"?\);/
	);
});
