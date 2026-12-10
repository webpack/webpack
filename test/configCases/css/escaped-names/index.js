import * as styles from "./style.module.css";

// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

const css = () =>
	fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8");

/**
 * The minifier writes escapes out and merges rules with the same body into one
 * selector list, so a minified build reads the resolved property name.
 * @param {string} rule scoped class of the rule
 * @param {string} property declaration to read, as spelled in the output
 * @param {string=} resolved the property name with its escapes resolved
 * @returns {string} its emitted value
 */
const valueOf = (rule, property, resolved = property) =>
	new RegExp(
		`\\.${rule}(?:,[^{}]*)?\\s*\\{[^}]*${MINIMIZE ? resolved : property}:\\s*([^;}]+)`
	)
		.exec(css())[1]
		.trim();

it("should scope the value of an escaped property name", () => {
	// `\61 nimation-name` is `animation-name`, so it names the scoped keyframes.
	expect(valueOf(styles["escaped-property"], "\\\\61 nimation-name", "animation-name")).toBe(
		styles.spin
	);
	expect(valueOf(styles["plain-property"], "animation-name")).toBe(
		styles.spin
	);
	expect(valueOf(styles["escaped-property-inner"], "anim\\\\61 tion-name", "animation-name")).toBe(
		styles.spin
	);
	// `co\6cor` is `color`, which scopes nothing — the probe has to resolve it
	// and then miss, not hash the raw bytes and miss for the wrong reason.
	expect(valueOf(styles["escaped-unknown-property"], "co\\\\6cor", "color")).toBe("red");
});

it("should scope the name of an escaped at-rule", () => {
	expect(styles.slide).toBe("_slide");
	expect(css()).toContain(
		`${MINIMIZE ? "@keyframes" : "@\\6b eyframes"} ${styles.slide}`
	);
	expect(valueOf(styles["escaped-at-rule"], "animation-name")).toBe(
		styles.slide
	);
});

it("should resolve an asset behind an escaped url()", () => {
	const plain = valueOf(styles["plain-url"], "background");
	expect(plain).toMatch(/^url\([^)]+\.png\)$/);
	for (const rule of ["escaped-url", "escaped-url-long", "escaped-url-bare"]) {
		expect(valueOf(styles[rule], "background")).toBe(plain);
	}
});

it("should emit the stylesheet", () => {
	// The snapshot is of unminified output.
	if (!MINIMIZE) {
		expect(css()).toMatchSnapshot();
	}
});

it("should scope an escaped custom property with its use", () => {
	// Chromium reads `\2d\2d x`, `\-\-x` and `--x` as the one property, so a
	// scoped build has to rename the pair together.
	for (const [rule, name] of [
		["escaped-custom-property", "one"],
		["escaped-custom-property-use", "two"],
		["escaped-custom-property-both", "three"],
		["escaped-custom-property-at-rule", "four"]
	]) {
		expect(styles[name]).toBe(`--_${name}`);
		expect(valueOf(styles[rule], "color")).toBe(`var(${styles[name]})`);
	}
	expect(css()).toContain(`@property ${styles.four}`);
});

it("should keep the space after a name ending in an escape", () => {
	expect(styles["fade\u0001"]).toBe("_fade\u0001");
	// The minifier keeps the terminating space but drops the one before `{`.
	expect(css()).toContain(
		MINIMIZE ? "@keyframes _fade\\1 {" : "@keyframes _fade\\1  {"
	);
	expect(valueOf(styles["escape-at-name-end"], "animation")).toBe(
		"_fade\\1  linear"
	);
});
