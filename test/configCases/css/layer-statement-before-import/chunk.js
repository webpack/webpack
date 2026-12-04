import "./main.css";
import "./between.css";
import "./nested.css";
import "./anonymous-layer.css";
import "./earlier.css";
import "./after-earlier.css";
import "./with-shared.css";
import "./with-external.css";
import "./trailing.css";
import "./cycle-a.css";
import "./charset-between.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

const prefix =
	process.env.NODE_ENV === "production" ? "link.production" : "link.development";
const readCss = (name) =>
	fs
		.readFileSync(path.join(__dirname, name), "utf-8")
		.replace(/\/\*[^]*?\*\//g, "")
		.trim();

const css = readCss(`${prefix}.main.css`);

it("should write a stylesheet's layer statements ahead of the styles its imports bring", () => {
	expect(css).toMatch(
		/@layer a,\s*c;\s*@layer c\s*\{[^}]*\.in-c\s*\{[^}]*\}\s*\}\s*@layer a\s*\{[^}]*\.in-a\s*\{/
	);
	expect(css).toMatch(
		/\.first\s*\{[^}]*\}\s*@layer b;\s*@layer b\s*\{[^}]*\.in-b\s*\{/
	);
});

it("should write a statement of a stylesheet inside a layer ahead of that layer's imports", () => {
	expect(css).toMatch(
		/@layer p;\s*@layer p\s*\{\s*@layer na,\s*nc;\s*\}\s*@layer p\s*\{\s*@layer nc\s*\{[^}]*\.in-c/
	);
});

it("should keep a statement with its stylesheet when an import of it was loaded before", () => {
	expect(css).toMatch(
		/\.earlier\s*\{[^}]*\}\s*@layer w;\s*@layer x;\s*\.late\s*\{/
	);
});

it("should write a statement ahead of the first import of its stylesheet that is new to the chunk", () => {
	expect(css).toMatch(
		/@layer y;\s*\.fresh\s*\{[^}]*\}\s*\.shared-user\s*\{/
	);
});

it("should write a statement ahead of local rules when an external import is present", () => {
	expect(css).toMatch(/@layer e;\s*\.fresh2\s*\{/);
});

it("should keep layer statements with their rules inside an anonymous layer", () => {
	expect(css).toMatch(/@layer\s*\{\s*@layer na,\s*nc;\s*\.child\s*\{/);
});

it("should write the statements of another entry's stylesheet ahead of its import", () => {
	expect(readCss(`${prefix}.second.css`)).toMatch(
		/^@layer z;\s*\.second-dep\s*\{[^}]*\}\s*\.second\s*\{/
	);
});

it("should keep a statement ahead of an import that is not inlined", () => {
	expect(css).toMatch(/@layer t;\s*\.trailer\s*\{/);
	expect(css).toMatch(/@layer s;\s*\.cycle-b\s*\{/);
});

it("should leave a statement group in place when a dependency replacement touches it", () => {
	expect(css).toMatch(
		/\.charset-inner\s*\{[^}]*\}\s*@layer q;\s*@layer r;\s*\.charset-between\s*\{/
	);
	expect(css.match(/@charset/g)).toHaveLength(1);
});
