import main from "./main.css";
import between from "./between.css";
import nested from "./nested.css";
import anonymousLayer from "./anonymous-layer.css";
import late from "./after-earlier.css";
import shared from "./with-shared.css";
import external from "./with-external.css";
import trailing from "./trailing.css";
import cycled from "./cycle-a.css";
import touched from "./charset-between.css";

const css = (text) => text.replace(/\/\*[^]*?\*\//g, "").trim();

it("should write a stylesheet's layer statements ahead of the styles its imports bring", () => {
	expect(css(main)).toMatch(
		/^@charset "UTF-8";\s*@layer a,\s*c;\s*@layer c\s*\{[^}]*\.in-c\s*\{[^}]*\}\s*\}\s*@layer a\s*\{[^}]*\.in-a\s*\{/
	);
	expect(css(between)).toMatch(
		/^\.first\s*\{[^}]*\}\s*@layer b;\s*@layer b\s*\{[^}]*\.in-b\s*\{/
	);
	expect(css(between).match(/\.first\s*\{/g)).toHaveLength(1);
});

it("should write a statement of a stylesheet inside a layer ahead of that layer's imports", () => {
	expect(css(nested)).toMatch(
		/^@layer p;\s*@layer p\s*\{\s*@layer na,\s*nc;\s*\}\s*@layer p\s*\{\s*@layer nc\s*\{[^}]*\.in-c/
	);
});

it("should write a statement ahead of every import of its stylesheet that follows it", () => {
	expect(css(late)).toMatch(
		/^@layer w;\s*@layer x;\s*\.earlier\s*\{[^}]*\}\s*\.late\s*\{/
	);
	expect(css(shared)).toMatch(
		/^@layer y;\s*\.first\s*\{[^}]*\}\s*\.fresh\s*\{[^}]*\}\s*\.shared-user\s*\{/
	);
});

it("should write a statement ahead of local rules when an external import is present", () => {
	expect(css(external)).toMatch(
		/@layer e;\s*\.fresh2\s*\{/
	);
});

it("should keep layer statements with their rules inside an anonymous layer", () => {
	expect(css(anonymousLayer)).toMatch(
		/@layer\s*\{\s*@layer na,\s*nc;\s*\.child\s*\{/
	);
});

it("should keep a statement after earlier local rules and emit it once", () => {
	expect(css(trailing)).toMatch(
		/\.fresh\s*\{[^}]*\}\s*@layer t;\s*\.trailer\s*\{/
	);
	expect(css(trailing).match(/@layer t;/g)).toHaveLength(1);
	expect(css(cycled)).toMatch(
		/^@layer s;\s*\.cycle-b\s*\{[^}]*\}\s*\.cycle-a\s*\{/
	);
});

it("should leave a statement group in place when a dependency replacement touches it", () => {
	expect(css(touched)).toMatch(
		/\.charset-inner\s*\{[^}]*\}\s*@layer q;\s*@layer r;\s*\.charset-between\s*\{/
	);
	expect(css(touched).match(/@charset/g)).toHaveLength(1);
});
