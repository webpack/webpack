import "./style.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

it("should keep a stylesheet @import out of shared modules", () => {
	const css = fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8");
	// a minimizer drops the whitespace and the last semicolon of a rule
	const compact = css.replace(/\s+/g, "").replace(/;\}/g, "}");
	expect(compact).toContain(".shared-styles{color:red}");
	expect(compact).toContain(".app{color:blue}");
});
