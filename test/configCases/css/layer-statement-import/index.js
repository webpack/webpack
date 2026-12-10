import "./main.link.css";
import "./between.link.css";
import "./media.link.css";
import "./wrapped.link.css";
import "./trailing.link.css";
import "./value.module.css";
import "./value-order.module.css";
import "./escaped.link.css";
import open from "./open.text.css";
import text from "./statements.text.css";
import sheet from "./statements.css-style-sheet.css";
import "./statements.style.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

const withoutComments = (css) => css.replace(/\/\*[^]*?\*\//g, "").trim();
const chunkCss = withoutComments(
	fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf8")
);

it("should write a layer statement ahead of the rules its imports bring", () => {
	// The minifier merges `.own` and `.first` into one rule, and drops the
	// `@layer b;` the `@layer b` block right after it repeats.
	expect(chunkCss).toMatch(
		MINIMIZE
			? /@layer low,high;@layer high\{\.blue[^}]*\}\}@layer low\{\.red[^}]*\}\}\.first,\.own\{[^}]*\}@layer b\{\.in-b[^}]*\}\}@layer kept;\.between/
			: /@layer low,\s*high;\s*@layer high\s*\{\s*\.blue[^}]*\}\s*\}\s*@layer low\s*\{\s*\.red[^}]*\}\s*\}\s*\.own/
	);
	if (!MINIMIZE) {
		expect(chunkCss).toMatch(
			/\.first[^}]*\}\s*@layer b;\s*@layer b\s*\{\s*\.in-b[^}]*\}\s*\}\s*@layer kept;\s*\.between/
		);
	}
});

it("should keep a layer statement naming a CSS Modules value where it is written", () => {
	expect(chunkCss).toMatch(/\.plain[^}]*\}\s*@layer base;\s*\.[\w-]*value/);
	expect(chunkCss).not.toMatch(/base\./);
	expect(chunkCss).toMatch(/\.plain-value[^}]*\}\s*@layer va;\s*@layer vb;/);
});

it("should keep a layer statement with escaped names in its layer", () => {
	// The minifier merges the two `@layer esc` blocks.
	expect(chunkCss).toMatch(
		MINIMIZE
			? /@layer esc\{@layer a\\,b;@layer c\{/
			: /@layer esc\s*\{\s*@layer a\\,b;\s*\}/
	);
});

it("should keep a remote import whole after a layer statement left open", () => {
	expect(withoutComments(open)).toMatch(
		/^@import url\("?https:\/\/example\.com\/remote\.css"?\);\s*@layer o/
	);
});

it("should keep a layer statement after the rules written before it", () => {
	expect(chunkCss).toMatch(
		/\.before-trailing[^}]*\}\s*@layer t;\s*\.trailer/
	);
});

it("should keep a layer statement inside a media condition ahead of its imports", () => {
	// The minifier merges the two `@media screen` blocks.
	expect(chunkCss).toMatch(
		MINIMIZE
			? /@media screen\{@layer m;@layer m\{\.in-m/
			: /@media screen\s*\{\s*@layer m;\s*\}\s*@media screen\s*\{\s*@layer m\s*\{\s*\.in-m/
	);
});

it("should keep a layer statement with its stylesheet in an anonymous layer, and in a commented one ahead of its imports", () => {
	expect(chunkCss).toMatch(
		/@layer\s*\{\s*@layer x\s*\{\s*\.in-x[^}]*\}\s*\}\s*\}\s*@layer\s*\{\s*@layer x[;}]/
	);
	// The minifier merges the two `@layer outer` blocks.
	expect(chunkCss).toMatch(
		MINIMIZE
			? /@layer outer\{@layer c1,c2;@layer c2\{\.in-c/
			: /@layer outer\s*\{\s*@layer c1,\s*c2;\s*\}\s*@layer outer\s*\{\s*@layer c2\s*\{\s*\.in-c/
	);
});

it("should write a layer statement first in a text export", () => {
	expect(withoutComments(text)).toMatch(
		/^@layer low,\s*high;\s*@import url\("?https:\/\/example\.com\/remote\.css"?\);\s*@layer high\s*\{\s*\.blue[^}]*\}\s*\}\s*@layer low\s*\{\s*\.red/
	);
});

it("should write a layer statement first in a CSSStyleSheet export", () => {
	expect(withoutComments(sheet._cssText)).toMatch(
		/^@layer low,\s*high;\s*@layer high\s*\{\s*\.blue[^}]*\}\s*\}\s*@layer low\s*\{\s*\.red/
	);
});

it("should inject a layer statement before the styles its imports bring", () => {
	const styles = [...document.getElementsByTagName("style")].map((style) =>
		withoutComments(style.textContent)
	);
	const statement = styles.findIndex((css) =>
		/^@layer low,\s*high;$/.test(css)
	);
	expect(statement).toBeGreaterThan(-1);
	expect(
		styles.findIndex((css) => /@layer high\s*\{\s*\.blue/.test(css))
	).toBeGreaterThan(statement);
});
