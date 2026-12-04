import sheet from "./main.css";
import between from "./between.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

const bundle = fs.readFileSync(path.join(__dirname, "sheet.js"), "utf-8");
const cssOf = (file) => bundle.slice(bundle.indexOf(`*** css ./${file} (`));

it("should write a stylesheet's layer statements ahead of the styles its imports bring", () => {
	expect(sheet).toBeInstanceOf(CSSStyleSheet);
	const css = cssOf("main.css");
	const statements = css.indexOf("@layer a, c;");
	const inC = css.indexOf("@layer c {");
	expect(statements).toBeGreaterThan(-1);
	expect(inC).toBeGreaterThan(statements);
	expect(css.indexOf("@layer a {")).toBeGreaterThan(inC);
});

it("should write a statement between the imports of a stylesheet ahead of the later one", () => {
	expect(between).toBeInstanceOf(CSSStyleSheet);
	const css = cssOf("between.css");
	const first = css.indexOf(".first {");
	const statement = css.indexOf("@layer b;");
	expect(first).toBeGreaterThan(-1);
	expect(statement).toBeGreaterThan(first);
	expect(css.indexOf("@layer b {")).toBeGreaterThan(statement);
});
