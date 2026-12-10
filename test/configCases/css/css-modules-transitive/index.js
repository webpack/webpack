import composes from "./composes.module.css";
import values from "./values.module.css";
import icss from "./icss.module.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

const css = () =>
	document
		.getElementsByTagName("link")
		.find((link) => link.href.endsWith("bundle0.css"))
		.sheet.css.replace(/\/\*[\s\S]*?\*\//g, "")
		.replace(/\s+/g, "");

/**
 * Whether the whitespace-free stylesheet holds a rule for the selector with this
 * body, also where the minimizer dropped the last `;` or merged equal rules.
 * @param {string} text stylesheet text without whitespace
 * @param {string} selector the rule's selector
 * @param {string} body the declarations, each ending in `;`
 * @returns {boolean} whether such a rule is there
 */
const hasRule = (text, selector, body) => {
	const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	return new RegExp(
		`(?:^|[{};])(?:[^{}]*,)?${escape(selector)}(?:,[^{}]*)?\\{${escape(body.replace(/;$/, ""))};?\\}`
	).test(text);
};

it("follows composes chains at any depth", () => {
	expect({ ...composes }).toEqual({
		e: "e",
		d: "d e",
		c: "c d e",
		b: "b c d e",
		a: "a b c d e",
		x1: "x1 x2 x3 x4 x5",
		m1: "m1 m2 m3 m4 m5",
		multi: "multi b c d e x1 x2 x3 x4 x5",
		decls: "decls c d e m2 m3 m4 m5",
		left: "left d e",
		right: "right c d e",
		diamond: "diamond left d e right c d e",
		// The cycle ends where it started; the repeated name is harmless.
		loop: "loop loop-other loop"
	});
});

it("follows @value aliases and re-exports at any depth", () => {
	expect({ ...values }).toEqual({
		v1: "red",
		v2: "red",
		v3: "red",
		v4: "red",
		imported: "blue",
		alias: "blue",
		anim: "spin",
		sel: ".picked",
		// An imported value used as a name is scoped here, as a local `@value` is.
		spin: "spin",
		picked: "picked",
		local: "local",
		"via-import": "via-import",
		animated: "animated"
	});
	const text = css();
	expect(hasRule(text, ".local", "color:red;")).toBe(true);
	expect(hasRule(text, ".via-import", "color:blue;background:blue;")).toBe(true);
	expect(text).toContain("@keyframesspin{");
	expect(hasRule(text, ".animated", "animation:spin1s;")).toBe(true);
	// The minimizer spells a color its shortest way.
	expect(
		hasRule(
			text,
			".picked",
			MINIMIZE ? "color:#000;" : "color:black;"
		)
	).toBe(true);
});

it("follows ICSS :import/:export re-exports at any depth", () => {
	expect({ ...icss }).toEqual({ tone: "purple", icss: "icss" });
	expect(hasRule(css(), ".icss", "color:purple;")).toBe(true);
});
