import "./barrier-root.link.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

const css = fs
	.readFileSync(path.join(__dirname, "bundle4.css"), "utf8")
	.replace(/\/\*[^]*?\*\//g, "")
	.trim();

it("should hoist past a stylesheet whose layer statements moved out", () => {
	expect(css).toMatch(
		/^@layer base;\s*@layer base2;\s*@import url\("?https:\/\/example\.com\/barrier\.css"?\);/
	);
});
