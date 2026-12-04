import "./main.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

it("keeps layer statements ahead of imports in a shared chunk", () => {
	const css = fs.readFileSync(
		path.join(__dirname, "shared.styles.css"),
		"utf-8"
	);
	expect(css).toMatch(/@layer a, c;[\s\S]*@layer [ac] \{/);
	expect(css).not.toMatch(/@layer [ac] \{[\s\S]*@layer a, c;/);
});
