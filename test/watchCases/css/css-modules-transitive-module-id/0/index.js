import * as composes from "./a.module.css";
import * as value from "./value.module.css";
import text from "./a-text.module.css";
import page from "./page.html";
import "./style-a.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

const id = `c${WATCH_STEP}`;

it("should name a class composed through another module by its current id", () => {
	expect(composes.a.split(" ").pop()).toBe(`app-${id}-c`);
	const css = fs.readFileSync(path.join(__dirname, "main.css"), "utf-8");
	expect(css).toContain(`.app-${id}-c`);
});

it("should name a class imported through another module by its current id", () => {
	expect(value.c).toBe(`app-${id}-c`);
});

it("should name a class in merged text by its current id", () => {
	expect(text).toMatch(new RegExp(`\\.app-text${WATCH_STEP}-c\\s*\\{`));
});

it("should name a page's classes by their current ids", () => {
	// the page's own and its `srcdoc` document's, however each is quoted
	const names = new RegExp(
		`class=(?:"|&quot;)[^"&]* app-page${WATCH_STEP}-c(?:"|&quot;)`,
		"g"
	);
	expect(page.match(names)).toHaveLength(2);
});

it("should check an import cycle with the current id of the copy", () => {
	const source = fs.readFileSync(path.join(__dirname, "bundle.js"), "utf-8");
	// a minimized build writes `.style0` for `["style0"]`
	expect(source).toMatch(new RegExp(`style${WATCH_STEP}(?:"\\])?\\.loaded`));
	expect(source).not.toMatch(
		new RegExp(`style${1 - WATCH_STEP}(?:"\\])?\\.loaded`)
	);
});
