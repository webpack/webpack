import "./shared-conflict.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

it("uses the earliest required position when chunk groups disagree", () => {
	const css = fs.readFileSync(
		path.join(__dirname, "conflict.styles.css"),
		"utf-8"
	);
	expect(css).toMatch(/@layer low, high;[\s\S]*@layer high \{/);
});
