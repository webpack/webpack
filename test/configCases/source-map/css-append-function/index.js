import "./style.css";
import fs from "fs";
import path from "path";

it("should use a block comment in CSS when append is a function", () => {
	const css = fs.readFileSync(path.resolve(__dirname, "style.css"), "utf-8");
	expect(css).not.toContain("//# sourceMappingURL");
	expect(css.endsWith("\n/*# sourceMappingURL=style.css.map*/")).toBe(true);
	const js = fs.readFileSync(__filename, "utf-8");
	expect(js).toContain("//# sourceMappingURL=bundle0.js.map");
});
