import "./style.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

it("should keep the escaped space that ends a query of a rebuilt @import media list", () => {
	const css = fs.readFileSync(
		path.join(__dirname, `bundle${__STATS_I__}.css`),
		"utf-8"
	);
	// `scr\,` would escape the comma and join `screen` into the first query.
	expect(css).toMatch(/@media\s*scr\\ ,\s*screen,\s*not all\s*\{/);
});
