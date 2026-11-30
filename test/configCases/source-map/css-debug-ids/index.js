import "./style.css";
import fs from "fs";
import path from "path";

it("should use block comments in CSS for debug ids", () => {
	const css = fs.readFileSync(path.resolve(__dirname, "style.css"), "utf-8");
	expect(css).not.toContain("//#");
	expect(css).toMatch(/\n\/\*# debugId=[\da-f-]+\*\/\n\/\*# sourceMappingURL=style\.css\.map\*\/$/);
	const js = fs.readFileSync(__filename, "utf-8");
	expect(js).toMatch(/\n\/\/# debugId=[\da-f-]+\n\/\/# sourceMappingURL=bundle0\.js\.map/);
});
