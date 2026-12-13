import * as style from "./style.module.css";
import * as breakpoints from "./breakpoints.module.css";
import * as consumer from "./consumer.module.css";
import * as cycleA from "./cycle-a.module.css";
import * as layout from "./layout.module.css";
import * as limit from "./limit.module.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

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
		`\\.[^\\s{}]*_css-${className}(?:,[^{}]*)?\\s*\\{(?:[^}]*?[\\s;])?${property}:\\s*([^;}\\n]+)`
	).exec(css);
	expect(rule).not.toBe(null);
	return rule[1].trim();
};

/**
 * The value expected in the emitted stylesheet, which the minimizer folds.
 * @param {string} plain the value as substituted
 * @param {string} minified the same value once `calc()` is folded and spaces dropped
 * @returns {string} the one this run emits
 */
const emitted = (plain, minified) =>
	MINIMIZE ? minified : plain;

it("should resolve a local @value named in a media query @value", () => {
	expect(css).toMatch(/@media only screen and \(min-width:\s*1000px\)\s*\{/);
	expect(style.lgWide).toBe("only screen and (min-width: 1000px)");
});

it("should resolve a local @value named in a declaration @value", () => {
	expect(declarationValue("decl", "width")).toBe(
		emitted("calc(1000px * 2)", "2000px")
	);
	expect(declarationValue("decl", "height")).toBe(
		emitted("calc(1000px * 2)", "2000px")
	);
	expect(declarationValue("decl", "margin")).toBe(
		emitted("calc((1000px) + max(1000px, 10px))", "2000px")
	);
	expect(style.double).toBe("calc(1000px * 2)");
	expect(style.doubleAlias).toBe("calc(1000px * 2)");
});

it("should leave strings, url(), dashed idents, longer idents and class selectors as written", () => {
	expect(declarationValue("decl", "content")).toBe(
		emitted(
			'"lg" url(lg.png) var(--lg) lg-x lgWide-x .lg ./**/lg',
			'"lg" url(lg.png) var(--lg) lg-x lgWide-x.lg.lg'
		)
	);
});

it("should use the definition in effect where the @value is declared", () => {
	expect(style.lg).toBe("500px");
	expect(declarationValue("decl", "padding")).toBe(
		emitted("calc(500px * 3)", "1500px")
	);
});

it("should stop expanding a local @value past the size limit", () => {
	expect(style.a11).toHaveLength(17 * 2 ** 11 - 1);
	expect(style.a12).toBe("a11 a11");
	expect(style.a13).toBe("a11 a11 a11 a11");
});

it("should resolve a local @value named in url() inside a @value", () => {
	expect(declarationValue("url", "background-image")).toMatch(
		/^url\([\da-f]+\.png\)$/
	);
	expect(style.pictureUrl).toBe('url("./img.png")');
	expect(style.bareUrl).toBe("url(img.png)");
});

it("should resolve an imported @value named in a local @value", () => {
	expect(css).toMatch(
		/@media \(min-width:\s*768px\) and \(max-width:\s*1000px\)\s*\{\s*\.[^\s{]*_css-betweenRule/
	);
	expect(declarationValue("spacingRule", "margin")).toBe(
		emitted("calc(8px * 2) 8px", "16px 8px")
	);
	expect(layout.between).toBe("(min-width: 768px) and (max-width: 1000px)");
	expect(layout.spacing).toBe("calc(8px * 2) 8px");
	expect(layout.reexported).toBe("(min-width: 768px)");
	expect(layout.spacingAlias).toBe("calc(8px * 2) 8px");
	expect(layout.exportedSpacing).toBe("calc(8px * 2) 8px");
	expect(layout.unresolved).toBe("calc(missing + 8px)");
	expect(layout.urlUntouched).toBe("url(gap) url(between)");
	expect(breakpoints.mdUp).toBe("(min-width: 768px)");
});

it("should resolve an imported @value through the module importing it", () => {
	expect(css).toMatch(
		/@media \(min-width:\s*768px\) and \(max-width:\s*1000px\) and \(orientation:\s*landscape\)\s*\{/
	);
	expect(declarationValue("consumer", "padding")).toBe(
		emitted("calc(8px * 2) 8px", "16px 8px")
	);
	expect(declarationValue("consumer", "width")).toBe(
		emitted("calc(768px - 8px)", "760px")
	);
	expect(consumer.wide).toBe(
		"(min-width: 768px) and (max-width: 1000px) and (orientation: landscape)"
	);
});

it("should leave an imported @value as written past the size limit", () => {
	expect(limit.twice).toBe("a11 a11");
	expect(declarationValue("limitRule", "content")).toBe("a11 a11");
});

it("should stop at a cycle of imported @value", () => {
	expect(cycleA.cycleA).toMatch(
		/^calc\((calc\()?cycle[AB] \+ 1px\)( \+ 1px\))?$/
	);
});
