import * as style from "./style.module.css";
import "./no-scoping.module.css";
import "./global.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

const css = fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8");

/**
 * The single ident an at-rule prelude names, e.g. `@keyframes <name>`.
 * @param {RegExp} re pattern whose first group captures the prelude ident
 * @returns {string} the captured ident
 */
const preludeName = (re) => {
	const match = re.exec(css);
	expect(match).not.toBe(null);
	return match[1];
};

/**
 * The value of a declaration in the rule holding the given (scoped) class.
 * @param {string} className unscoped class name
 * @param {string} property declaration property name
 * @returns {string} the declaration value
 */
const declarationValue = (className, property) => {
	// The scoped ident always ends in `_css-<class>`, so anchoring on that
	// separator keeps `anim` from matching `prefixed-anim` and friends.
	const rule = new RegExp(
		`\\.[^\\s{}]*_css-${className}(?:,[^{}]*)?\\s*\\{[^}]*?${property}:\\s*([^;}\\n]+)`
	).exec(css);
	expect(rule).not.toBe(null);
	return rule[1].trim();
};

/**
 * The declaration block of the rule holding the given (scoped) class.
 * @param {string} className unscoped class name
 * @returns {string} everything between the rule's braces
 */
const ruleBody = (className) => {
	const rule = new RegExp(
		`\\.[^\\s{}]*_css-${className}(?:,[^{}]*)?\\s*\\{([^}]*)\\}`
	).exec(css);
	expect(rule).not.toBe(null);
	return rule[1];
};

/**
 * How many times a substring occurs in another.
 * @param {string} haystack string to search
 * @param {string} needle substring to count
 * @returns {number} occurrence count
 */
const countOf = (haystack, needle) => haystack.split(needle).length - 1;

/**
 * A declaration with the spaces the minimizer may drop removed.
 * @param {string} declaration `property: value`
 * @returns {string} the same declaration without optional spaces
 */
const compact = (declaration) =>
	declaration.replace(/\s*([:,])\s*/g, "$1").trim();

/**
 * The declarations of a rule body, each spelled as `compact` spells it.
 * @param {string} body everything between a rule's braces
 * @returns {string[]} its declarations
 */
const declarationsOf = (body) =>
	body.split(";").map(compact).filter(Boolean);

/**
 * How many `@keyframes <name> {` blocks the stylesheet holds.
 * @param {string} name the keyframes name
 * @returns {number} the count
 */
const keyframesCount = (name) =>
	(css.match(new RegExp(`@keyframes ${name}\\s*\\{`, "g")) || []).length;

// The minimizer spells a color its shortest way.
const minimized = Boolean(MINIMIZE);

it("should emit the whole stylesheet with every prelude ident replaced once", () => {
	// The snapshot is of unminified output.
	if (!minimized) expect(css).toMatchSnapshot();
});

it("should give @keyframes and its animation references the same @value-derived name", () => {
	const name = preludeName(
		/@keyframes ([^\s{]+)\s*\{\s*(?:from|0%)\s*\{\s*opacity:\s*0;?\s*\}\s*to\s*\{/
	);
	expect(name).toBe("value-at-rule-prelude-style_module_css-pulseAnim");
	expect(declarationValue("anim", "animation")).toBe(`${name} 2s linear`);
	expect(declarationValue("anim", "animation-name")).toBe(name);
});

it("should not concatenate the @value name onto its own substituted value", () => {
	expect(css).not.toMatch(/pulseAnimpulseAnim/);
	expect(css).not.toMatch(/spinAnimspinAnim/);
	expect(css).not.toMatch(/fadeAnimfadeAnim/);
	expect(css).not.toMatch(/romanCounterromanCounter/);
	expect(css).not.toMatch(/sidebarContainersidebarContainer/);
	expect(css).not.toMatch(/scopeRootClsscopeRootCls/);
	expect(css).not.toMatch(/scopeAttrClsscopeAttrCls/);
	expect(css).not.toMatch(/articlearticle/);
	expect(css).not.toMatch(/chainedAnimchainedAnim/);
	expect(css).not.toMatch(/importedAnimimportedAnim/);
});

it("should substitute every occurrence of a repeated @value animation name", () => {
	const pulse = "value-at-rule-prelude-style_module_css-pulseAnim";
	const spin = "value-at-rule-prelude-style_module_css-spinAnim";

	// An overriding second declaration is substituted like the first.
	const override = ruleBody("override-anim");
	expect(countOf(override, pulse)).toBe(2);
	expect(declarationsOf(override)).toContain(
		compact(`animation: ${pulse} 1s linear`)
	);
	expect(declarationsOf(override)).toContain(
		compact(`animation: ${pulse} 2s linear`)
	);

	// Comma-separated lists substitute per entry, repeats included.
	expect(declarationsOf(ruleBody("multi-anim"))).toContain(
		compact(`animation-name: ${pulse}, ${spin}`)
	);
	expect(declarationsOf(ruleBody("repeat-anim"))).toContain(
		compact(`animation-name: ${pulse}, ${pulse}`)
	);
	expect(declarationsOf(ruleBody("shorthand-list-anim"))).toContain(
		compact(`animation: ${pulse} 1s, ${spin} 2s`)
	);

	// Two @keyframes blocks may name the same @value; both preludes replace.
	expect(keyframesCount(pulse)).toBe(2);
});

it("should scope a vendor-prefixed @keyframes named by a @value", () => {
	const name = preludeName(/@-webkit-keyframes ([^\s{]+)/);
	expect(name).toBe("value-at-rule-prelude-style_module_css-spinAnim");
	expect(declarationValue("prefixed-anim", "-webkit-animation-name")).toBe(name);
});

it("should scope a @value named by an explicit local() in the prelude", () => {
	const name = preludeName(/@keyframes ([^\s{]*fadeAnim)/);
	expect(name).toBe("value-at-rule-prelude-style_module_css-fadeAnim");
	expect(declarationValue("local-anim", "animation-name")).toBe(name);
});

it("should substitute but not scope a @value named by global() in the prelude", () => {
	expect(css).toMatch(/@keyframes sharedAnim\s*\{/);
});

it("should resolve a chained @value used as a @keyframes name", () => {
	const name = preludeName(/@keyframes ([^\s{]*chainedAnim)/);
	expect(name).toBe("value-at-rule-prelude-style_module_css-chainedAnim");
	expect(declarationValue("chained-anim", "animation-name")).toBe(name);
});

it("should resolve then scope an imported @value used as a @keyframes name, as a local one", () => {
	const name = preludeName(/@keyframes ([^\s{]*importedAnim)/);
	expect(name).toBe("value-at-rule-prelude-style_module_css-importedAnim");
	expect(declarationValue("imported-anim", "animation-name")).toBe(name);
});

it("should resolve an imported @value naming another module's @keyframes", () => {
	// `@value` resolves first, interpolation second, so all three sites land on
	// the defining module's scoped name rather than this module's.
	const name = "value-at-rule-prelude-values_module_css-importedKeyframes";
	expect(keyframesCount(name)).toBe(2);
	expect(declarationValue("imported-keyframes-anim", "animation")).toBe(
		`${name} 1s linear`
	);
	expect(declarationValue("imported-keyframes-anim", "animation-name")).toBe(
		name
	);
	expect(css).not.toMatch(/importedKeyframesimportedKeyframes/);
	expect(css).not.toMatch(new RegExp(`${name}${name}`));
});

it("should give @counter-style and its list-style references the same name", () => {
	const name = preludeName(
		/@counter-style ([^\s{]+)\s*\{\s*system:\s*cyclic;\s*symbols:\s*"\*"/
	);
	expect(name).toBe("value-at-rule-prelude-style_module_css-romanCounter");
	expect(declarationValue("counter", "list-style")).toBe(name);

	const importedName = preludeName(
		/@counter-style ([^\s{]+)\s*\{\s*system:\s*cyclic;\s*symbols:\s*"\+"/
	);
	expect(importedName).toBe(
		"value-at-rule-prelude-style_module_css-importedCounter"
	);
	expect(declarationValue("imported-counter", "list-style")).toBe(importedName);
});

it("should scope a @container name from a @value and still substitute its condition", () => {
	const match = /@container ([^\s{]+)\s*\(min-width:\s*([^)]+)\)/.exec(css);
	expect(match).not.toBe(null);
	expect(match[1]).toBe("value-at-rule-prelude-style_module_css-sidebarContainer");
	expect(match[2]).toBe("400px");
	expect(declarationValue("container", "container-name")).toBe(match[1]);
});

it("should replace @scope prelude idents once", () => {
	const match = /@scope\s*\(\.([^\s)]+)\)\s*to\s*\(([^\s)]+)\)/.exec(css);
	expect(match).not.toBe(null);
	expect(match[1]).toBe("value-at-rule-prelude-style_module_css-scopeRootCls");
	expect(match[2]).toBe("article");

	const attrMatch = /@scope\s*\(\[class=([^\]]+)\]\)/.exec(css);
	expect(attrMatch).not.toBe(null);
	expect(attrMatch[1]).toBe(
		"value-at-rule-prelude-style_module_css-scopeAttrCls"
	);
});

it("should resolve a @value standing in for a selector and then localize it", () => {
	// `@value x: .cls` names a class, so it scopes like the selector the author
	// would have written; a type selector has nothing to localize.
	expect(css).toMatch(
		/\.value-at-rule-prelude-style_module_css-resolvedCls\s*\{\s*color:\s*navy\s*[;}]/
	);
	expect(css).toMatch(
		/#value-at-rule-prelude-style_module_css-resolvedId\s*\{\s*color:\s*maroon\s*[;}]/
	);
	expect(css).toMatch(/\barticle\s*\{\s*color:\s*olive\s*[;}]/);
	expect(style.resolvedCls).toBe(
		"value-at-rule-prelude-style_module_css-resolvedCls"
	);
	expect(style.resolvedId).toBe(
		"value-at-rule-prelude-style_module_css-resolvedId"
	);
});

it("should substitute a @value naming a richer selector verbatim", () => {
	// The minimizer drops this rule: a later one with the same selector overrides it.
	if (!minimized) expect(css).toMatch(/\.outer \.inner\s*\{\s*color:\s*gray\s*[;}]/);
});

it("should resolve then localize an imported @value used as a selector, as a local one", () => {
	expect(css).toMatch(
		/\.value-at-rule-prelude-style_module_css-importedCls\s*\{\s*color:\s*silver\s*[;}]/
	);
	expect(style.importedCls).toBe(
		"value-at-rule-prelude-style_module_css-importedCls"
	);
	expect(css).toMatch(
		minimized
			? /\.outer \.inner\s*\{\s*color:\s*#fff\s*[;}]/
			: /\.outer \.inner\s*\{\s*color:\s*white\s*[;}]/
	);
});

it("should keep substituting a @value used as a whole @media query", () => {
	expect(css).toMatch(/@media\s*\(max-width:\s*599px\)\s*\{/);
});

it("should substitute a @value prelude name once when scoping is off for the at-rule", () => {
	expect(css).toMatch(/@keyframes unscopedPulse\s*\{/);
	expect(css).toMatch(/@counter-style unscopedCounter\s*\{/);
	expect(css).toMatch(
		/@container unscopedContainer\s*\(min-width:\s*400px\)\s*\{/
	);
	expect(declarationValue("no-scoping-anim", "animation")).toBe(
		"unscopedPulse 2s linear"
	);
	expect(declarationValue("no-scoping-anim", "list-style")).toBe(
		"unscopedCounter"
	);
	expect(declarationValue("no-scoping-anim", "container-name")).toBe(
		"unscopedContainer"
	);
});

it("should substitute a @value prelude name once in global mode", () => {
	expect(css).toMatch(/@keyframes globalPulse\s*\{/);
	expect(css).toMatch(/@counter-style globalCounter\s*\{/);
	expect(css).toMatch(
		minimized
			? /\.global-anim\s*\{[^}]*color:\s*#639\s*[;}]/
			: /\.global-anim\s*\{[^}]*color:\s*rebeccapurple\s*[;}]/
	);
	expect(css).toMatch(
		/\.global-anim\s*\{[^}]*--animation-name:\s*globalPulse\s*[;}]/
	);
});

it("should export a @value-named at-rule under the name it resolves to", () => {
	expect(style.animName).toBe("pulseAnim");
	expect(style.pulseAnim).toBe("value-at-rule-prelude-style_module_css-pulseAnim");
	expect(style.spinAnim).toBe("value-at-rule-prelude-style_module_css-spinAnim");
	expect(style.fadeAnim).toBe("value-at-rule-prelude-style_module_css-fadeAnim");
	expect(style.chainedAnim).toBe(
		"value-at-rule-prelude-style_module_css-chainedAnim"
	);
	expect(style.romanCounter).toBe(
		"value-at-rule-prelude-style_module_css-romanCounter"
	);
	expect(style.sidebarContainer).toBe(
		"value-at-rule-prelude-style_module_css-sidebarContainer"
	);
});

it("should export a @value-named at-rule under its resolved name only when that is one ident", () => {
	expect(style.spacedAnim).toBe(
		"value-at-rule-prelude-style_module_css-spacedAnim"
	);
	expect(declarationValue("spaced-anim", "animation-name")).toBe(
		style.spacedAnim
	);
	expect(style.richAnimName).toBe("rich anim");
	expect(Object.keys(style)).not.toContain("rich anim");
});

it("should export an at-rule named by an imported @value under its resolved name, as a local one", () => {
	expect(style.importedAnimName).toBe("importedAnim");
	expect(style.importedAnim).toBe(
		"value-at-rule-prelude-style_module_css-importedAnim"
	);
	expect(style.importedCounterName).toBe("importedCounter");
	expect(style.importedCounter).toBe(
		"value-at-rule-prelude-style_module_css-importedCounter"
	);
	// A name the defining module already scoped stays that module's.
	expect(style.importedKeyframes).toBe(
		"value-at-rule-prelude-values_module_css-importedKeyframes"
	);
	expect(style.importedRichName).toBe("imported rich");
	expect(css).toMatch(
		/@keyframes value-at-rule-prelude-style_module_css-imported\\ rich\s*\{/
	);
	expect(Object.keys(style)).not.toContain("imported rich");
});

it("should substitute a @value that resolves to a non-name or a keyword without scoping it", () => {
	expect(declarationValue("timing-anim", "animation")).toBe(
		"value-at-rule-prelude-style_module_css-pulseAnim 1s linear"
	);
	expect(declarationValue("imported-timing-anim", "animation")).toBe(
		"value-at-rule-prelude-style_module_css-importedAnim 2s linear"
	);
});

it("should scope and export an imported @value named by local()", () => {
	const name = "value-at-rule-prelude-style_module_css-importedLocalAnim";
	expect(declarationValue("imported-local-anim", "animation-name")).toBe(name);
	expect(style.importedLocalAnim).toBe(name);
});

it("should point an imported @value at the @keyframes its defining module scoped", () => {
	const name = "value-at-rule-prelude-values_module_css-definedAnim";
	expect(css).toMatch(new RegExp(`@keyframes ${name}\\s*\\{`));
	expect(declarationValue("defined-anim", "animation-name")).toBe(name);
});

it("should still export the classes of the stylesheet", () => {
	expect(style.anim).toMatch(/-anim$/);
	expect(style["in-container"]).toMatch(/-in-container$/);
	expect(style["in-scope"]).toMatch(/-in-scope$/);
	expect(style["in-media"]).toMatch(/-in-media$/);
});
