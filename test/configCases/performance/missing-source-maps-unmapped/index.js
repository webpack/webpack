import "./shaken";
import lost from "./lost";
import custom from "./custom-type";
import emitted from "./emitted.css";
import image from "./image.svg";
import inline from "./inline.svg";
import text from "./text.txt";
import data from "./data.json";
import page from "./page.html";

it("should report only modules whose content reaches a source map", () => {
	const fs = require("fs");
	const path = require("path");
	const map = JSON.parse(
		fs.readFileSync(path.join(__dirname, "emitted.css.map"), "utf8")
	);

	expect(lost).toEqual([1]);
	expect(custom).toEqual([1]);
	expect(emitted).toMatch(/emitted\.css$/);
	expect(map.sources.join()).toContain("emitted.css");
	expect(image).toMatch(/\.svg$/);
	expect(inline).toMatch(/^data:image\/svg\+xml/);
	expect(text.trim()).toBe("1");
	expect(data.value).toBe(1);
	expect(page).toContain("<p>1</p>");
	expect(page.match(/order: ?1/g).length).toBeGreaterThan(2);
});
