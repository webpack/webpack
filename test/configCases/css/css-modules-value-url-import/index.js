import * as style from "./style.module.css";
import * as importedViaValue from "./imported-via-value.module.css";
import * as urlValue from "./url-value.module.css";
import * as unusedUrlValue from "./unused-url-value.module.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

it("should support @value identifiers as @import URLs and inside url() functions", () => {
	// All three classes should be exported with hashed names.
	expect(style["bg-from-value"]).toMatch(/bg-from-value$/);
	expect(style["bg-from-bare-value"]).toMatch(/bg-from-bare-value$/);
	expect(style["bg-from-single-quoted-value"]).toMatch(
		/bg-from-single-quoted-value$/
	);

	const cssContent = fs.readFileSync(
		path.join(__dirname, "bundle0.css"),
		"utf-8"
	);

	// The @import via @value should pull in `imported.module.css`'s content.
	expect(cssContent).toMatch(/imported-class/);
	// The minimizer spells a color its shortest way.
	expect(cssContent).toMatch(
		MINIMIZE ? /color:#639\b/ : /rebeccapurple/
	);

	// The url() references should have been resolved against the @value paths
	// — not left as the literal identifier.
	expect(cssContent).not.toMatch(/url\(\s*bgPath\s*\)/);
	expect(cssContent).not.toMatch(/url\(\s*bareBgPath\s*\)/);
	expect(cssContent).not.toMatch(/url\(\s*singleQuotedBgPath\s*\)/);

	// The local-shape url() refs should resolve to the same asset. Each is read
	// from its own rule: the minimizer merges rules with equal bodies.
	const matches = [
		"bg-from-value",
		"bg-from-bare-value",
		"bg-from-single-quoted-value"
	].map((name) => {
		const match = new RegExp(
			`\\.${style[name]}(?:,[^{}]*)?\\s*\\{[^}]*background-image:\\s*url\\(([^)]+)\\)`
		).exec(cssContent);
		expect(match).not.toBeNull();
		return match[1];
	});
	const localUrls = new Set(matches);
	expect(localUrls.size).toBe(1);
	expect([...localUrls][0]).toMatch(/\.png$/);
});

it("should still resolve @value identifiers imported from another file when used in declaration values", () => {
	// `externalColor` is `@value externalColor from "./values.module.css"` and
	// is referenced as a regular declaration value — that path is unchanged
	// by the new @import/url() support and must keep working.
	expect(style["uses-external-color"]).toMatch(/uses-external-color$/);

	const cssContent = fs.readFileSync(
		path.join(__dirname, "bundle0.css"),
		"utf-8"
	);

	// The imported value should be substituted into the declaration.
	expect(cssContent).toMatch(
		MINIMIZE
			? /uses-external-color[\s\S]*color:\s*#639\b/
			: /uses-external-color[\s\S]*color:\s*rebeccapurple/
	);
});

it("should warn (and not crash) when an imported @value is used as @import URL or inside url()", () => {
	// `imported-via-value.module.css` exercises both unsupported positions —
	// the build emits warnings (asserted via warnings.js) but the rest of the
	// module still parses successfully and exports its classes.
	expect(importedViaValue["uses-external-bg"]).toMatch(/uses-external-bg$/);
});

it("should resolve a @value that is a url() where it is used", () => {
	const cssContent = fs.readFileSync(
		path.join(__dirname, "bundle0.css"),
		"utf-8"
	);
	// The minimizer moves the module header out, and merges rules with equal
	// bodies into one selector list.
	const rules = MINIMIZE
		? cssContent
		: cssContent.slice(cssContent.indexOf("url-value.module.css"));
	const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	const rule = (name, value) =>
		new RegExp(
			`(?:^|[\\n}])(?:[^{}]*,)?\\.${urlValue[name]}(?:,[^{}]*)?\\s*\\{\\s*background-image:\\s*${value};?\\s*\\}`
		);
	for (const name of [
		"uses-quoted-url",
		"uses-bare-url",
		"uses-escaped-url",
		"uses-spaced-url"
	]) {
		const match = rule(name, "url\\(([^)]+)\\)").exec(rules);
		expect(match).not.toBeNull();
		expect(match[1]).toMatch(/^[0-9a-f]+\.png$/);
	}
	expect(rules).not.toContain("shape.png");
	// Neither a url() a backslash-newline makes bad nor a value that is more than
	// one url() gets a dependency; each is left as written.
	expect(rules).toMatch(
		rule("uses-bad-url", escape("url(./img/sh\\\nape.png)"))
	);
	expect(rules).toMatch(
		rule("uses-not-one-url", escape(`url(./img/${"\\61".repeat(40)}) x`))
	);
	// Nothing of the removed `@value` rules is left before the first rule.
	expect(rules).not.toMatch(/^\s*(?:url\()?[0-9a-f]+\.png\)?\s*$/m);
});

it("should drop an unused @value url() without touching the next rule", () => {
	const cssContent = fs.readFileSync(
		path.join(__dirname, "bundle0.css"),
		"utf-8"
	);
	if (MINIMIZE) {
		// No module header is left to start from, so the rule has to follow the
		// previous rule's `}` directly.
		const ruleStart = cssContent.search(
			new RegExp(`\\.${unusedUrlValue.a}\\s*\\{`)
		);
		expect(ruleStart).toBeGreaterThan(0);
		expect(cssContent[ruleStart - 1]).toBe("}");
		return;
	}
	const start = cssContent.indexOf("unused-url-value.module.css");
	const ruleStart = cssContent.indexOf(`.${unusedUrlValue.a} {`, start);
	expect(start).not.toBe(-1);
	expect(ruleStart).not.toBe(-1);
	// The removed `@value` leaves nothing between the module header and `.a`.
	expect(cssContent.slice(start, ruleStart)).not.toContain("url(");
	expect(cssContent.slice(start, ruleStart)).not.toContain(".png");
});
