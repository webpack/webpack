import "./style.module.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

const css = fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8");
// The minifier folds calc() and shortens units, so each value has two forms.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

/**
 * The value of a declaration in the rule holding the given (scoped) class.
 * @param {string} className unscoped class name
 * @param {string} property declaration property name
 * @returns {string} the declaration value
 */
const declarationValue = (className, property) => {
	const rule = new RegExp(
		`\\.[^\\s{}]*_css-${className}\\s*\\{(?:[^}]*?[\\s;])?${property}:\\s*([^;}\\n]+)`
	).exec(css);
	expect(rule).not.toBe(null);
	return rule[1].trim();
};

const fade = "value-in-function-style_module_css-fade";

it("should substitute a @value as a bare name in the animation shorthand", () => {
	expect(declarationValue("bare", "animation")).toBe(
		MINIMIZE
			? `${fade}.3s ease-out.1s both`
			: `${fade} 300ms ease-out 100ms both`
	);
});

it("should substitute a @value inside calc() in the animation shorthand", () => {
	expect(declarationValue("calc-in-shorthand", "animation")).toBe(
		MINIMIZE
			? `${fade}.6s ease-out.3s both`
			: `${fade} calc(300ms * 2) ease-out calc(100ms * 3) both`
	);
});

it("should substitute a @value inside nested functions in the animation shorthand", () => {
	expect(declarationValue("nested-calc", "animation")).toBe(
		MINIMIZE
			? `${fade}.7s ease-out`
			: `${fade} calc((300ms + min(100ms, 50ms)) * 2) ease-out`
	);
});

it("should substitute an imported @value inside calc() in the animation shorthand", () => {
	expect(declarationValue("imported-in-calc", "animation")).toBe(
		MINIMIZE ? `${fade}.4s ease-out` : `${fade} calc(200ms * 2) ease-out`
	);
});

it("should keep substituting a @value inside calc() in longhands and transition", () => {
	expect(declarationValue("calc-in-longhands", "animation-duration")).toBe(
		MINIMIZE ? ".6s" : "calc(300ms * 2)"
	);
	expect(declarationValue("calc-in-transition", "transition")).toBe(
		MINIMIZE
			? "opacity.6s .3s ease-out"
			: "opacity calc(300ms * 2) ease-out calc(100ms * 3)"
	);
});

it("should substitute a @value in the function a known property walks", () => {
	expect(declarationValue("counter-reversed", "counter-reset")).toBe(
		MINIMIZE ? "reversed(.3s)" : "reversed(300ms)"
	);
	expect(declarationValue("grid-repeat", "grid-template-columns")).toBe(
		MINIMIZE
			? "repeat(2,[value-in-function-style_module_css-line] calc(.3s/1ms*1px))"
			: "repeat(2, [value-in-function-style_module_css-line] calc(300ms / 1ms * 1px))"
	);
});

it("should rewrite a @value once inside local() nested in another function", () => {
	expect(declarationValue("local-in-var", "animation")).toBe(
		MINIMIZE
			? `var(--value-in-function-style_module_css-animation,${fade}) 1s`
			: `var(--value-in-function-style_module_css-animation, ${fade}) 1s`
	);
});

it("should rewrite a grid line name once inside a function", () => {
	expect(declarationValue("grid-line-in-var", "grid-template-columns")).toBe(
		MINIMIZE
			? "var(--value-in-function-style_module_css-tracks,[value-in-function-style_module_css-grid-line] 1fr)"
			: "var(--value-in-function-style_module_css-tracks, [value-in-function-style_module_css-grid-line] 1fr)"
	);
	expect(declarationValue("repeat-count", "grid-template-columns")).toBe(
		MINIMIZE ? "repeat(3,1fr)" : "repeat(3, 1fr)"
	);
});

it("should substitute a @value in a [...] block of a later at-rule", () => {
	expect(css).toContain(
		"@container style(--value-in-function-style_module_css-tracks: [query-token])"
	);
});

it("should substitute a @value in a [...] block of a non-grid known property", () => {
	expect(css).toContain(
		MINIMIZE
			? "animation:if(style(--value-in-function-style_module_css-tracks: [query-token]) : fade 1s;else: fade 2s)"
			: "animation: if(style(--value-in-function-style_module_css-tracks: [query-token]): fade 1s; else: fade 2s);"
	);
});
