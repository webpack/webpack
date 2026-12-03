import * as style from "./style.module.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

const css = fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8");

/**
 * The value of a declaration in the rule holding the given (scoped) class.
 * @param {string} className unscoped class name
 * @param {string} property declaration property name
 * @returns {string} the declaration value
 */
const declarationValue = (className, property) => {
	const rule = new RegExp(
		`\\.[^\\s{}]*_css-${className}\\s*\\{[^}]*?[\\s{;]${property}:\\s*([^;\\n]+)`
	).exec(css);
	expect(rule).not.toBe(null);
	return rule[1].trim();
};

it("should resolve a local @value named in a media query @value", () => {
	expect(css).toMatch(/@media only screen and \(min-width: 1000px\)\s*\{/);
	expect(style.lgWide).toBe("only screen and (min-width: 1000px)");
});

it("should resolve a local @value named in a declaration @value", () => {
	expect(declarationValue("decl", "width")).toBe("calc(1000px * 2)");
	expect(declarationValue("decl", "height")).toBe("calc(1000px * 2)");
	expect(declarationValue("decl", "margin")).toBe(
		"calc((1000px) + max(1000px, 10px))"
	);
	expect(style.double).toBe("calc(1000px * 2)");
	expect(style.doubleAlias).toBe("calc(1000px * 2)");
});

it("should leave strings, url(), dashed idents, longer idents and class selectors as written", () => {
	expect(declarationValue("decl", "content")).toBe(
		'"lg" url(lg.png) var(--lg) lg-x lgWide-x .lg ./**/lg'
	);
});

it("should use the definition in effect where the @value is declared", () => {
	expect(style.lg).toBe("500px");
	expect(declarationValue("decl", "padding")).toBe("calc(500px * 3)");
});

it("should stop expanding a local @value past the size limit", () => {
	expect(style.a11).toHaveLength(17 * 2 ** 11 - 1);
	expect(style.a12).toBe("a11 a11");
	expect(style.a13).toBe("a11 a11 a11 a11");
});

it("should count the text after the last substituted value against the size limit", () => {
	expect(style.trailing).toBe("a11 a10 a9 a8 a3 a2 a1 0123456789abcdefghij");
});

it("should stop expanding local @values past the module-wide size limit", () => {
	expect(style.m3).toHaveLength(17 * 2 ** 11 + 17 * 2 ** 10 - 1);
	expect(style.m4).toBe("a11 a10");
});
