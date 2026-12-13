import { light as shadowedLight } from "shadowed-sef";
import { light as declaredLight } from "declared-nested-sef";
import { light as explicitLight } from "explicit-nested-true";
import { light as localAppLight } from "./local-app-nested/esm";
import { light as globArrayLight } from "glob-array-sef";
import { light as globStringLight } from "glob-string-sef";
import { light as stopAtNmLight } from "stop-at-node-modules";
import { light as unnamedInnerLight } from "unnamed-inner-sef";
import { light as brokenAncestorLight } from "broken-ancestor-sef";
import { light as arrayAncestorLight } from "array-ancestor-sef";
import { light as missingMidLight } from "missing-mid-sef";
import { light as namedAncestorLight } from "named-ancestor-no-sef";

// a local function, so a minimizer can't fold the needle into one literal
const join = (separator, ...parts) => parts.join(separator);

const SHADOWED_HEAVY = join("_", "HEAVY", "SHADOWED", "BY", "TYPE", "ONLY");
const DECLARED_HEAVY = join("_", "HEAVY", "DECLARED", "NESTED", "SEF");
const EXPLICIT_TRUE_HEAVY = join("_", "HEAVY", "EXPLICIT", "NESTED", "TRUE");
const LOCAL_APP_HEAVY = join("_", "HEAVY", "LOCAL", "APP", "NESTED");
const GLOB_ARRAY_HEAVY = join("_", "HEAVY", "GLOB", "ARRAY", "SEF");
const GLOB_STRING_HEAVY = join("_", "HEAVY", "GLOB", "STRING", "SEF");
const STOP_AT_NM_HEAVY = join("_", "HEAVY", "STOP", "AT", "NODE", "MODULES");
const UNNAMED_INNER_HEAVY = join("_", "HEAVY", "UNNAMED", "INNER");
const BROKEN_ANCESTOR_HEAVY = join("_", "HEAVY", "BROKEN", "ANCESTOR");
const ARRAY_ANCESTOR_HEAVY = join("_", "HEAVY", "ARRAY", "ANCESTOR");
const MISSING_MID_HEAVY = join("_", "HEAVY", "MISSING", "MID");
const NAMED_ANCESTOR_HEAVY = join("_", "HEAVY", "NAMED", "ANCESTOR", "NO", "SEF");

/**
 * @param {string} marker
 * @returns {boolean}
 */
function moduleSourceIncludes(marker) {
	return Object.keys(__webpack_modules__).some((id) =>
		String(__webpack_modules__[id]).includes(marker)
	);
}

/**
 * @param {string} marker string the heavy module exports
 * @param {string | number} id the heavy module's id
 * @returns {boolean} whether the heavy module is in the bundle
 */
function heavyIncluded(marker, id) {
	// the minimizer drops the unused marker export, so ask for the module itself
	if (process.env.WEBPACK_TEST_MINIMIZE) {
		return Object.prototype.hasOwnProperty.call(__webpack_modules__, id);
	}
	return moduleSourceIncludes(marker);
}

it("still runs the used export from all fixtures", () => {
	expect(shadowedLight).toBe("light");
	expect(declaredLight).toBe("light");
	expect(explicitLight).toBe("light");
	expect(localAppLight).toBe("light");
	expect(globArrayLight).toBe("light");
	expect(globStringLight).toBe("light");
	expect(stopAtNmLight).toBe("light");
	expect(unnamedInnerLight).toBe("light");
	expect(brokenAncestorLight).toBe("light");
	expect(arrayAncestorLight).toBe("light");
	expect(missingMidLight).toBe("light");
	expect(namedAncestorLight).toBe("light");
});

it("drops unused heavy when the nested package.json also declares sideEffects: false", () => {
	expect(heavyIncluded(DECLARED_HEAVY, require.resolveWeak("./node_modules/declared-nested-sef/esm/heavy.js"))).toBe(false);
});

it("should drop unused heavy when only the package root declares sideEffects: false", () => {
	// Root sideEffects: false; nested is type-only (entities-like).
	expect(heavyIncluded(SHADOWED_HEAVY, require.resolveWeak("./node_modules/shadowed-sef/esm/heavy.js"))).toBe(false);
});

it("keeps unused heavy when the nested package.json explicitly sets sideEffects: true", () => {
	expect(heavyIncluded(EXPLICIT_TRUE_HEAVY, require.resolveWeak("./node_modules/explicit-nested-true/esm/heavy.js"))).toBe(true);
});

it("does not inherit app-root sideEffects past a local nested package.json", () => {
	expect(heavyIncluded(LOCAL_APP_HEAVY, require.resolveWeak("./local-app-nested/esm/heavy.js"))).toBe(true);
});

it("rebases relativePath when inheriting array sideEffects globs", () => {
	// Root sideEffects: ["./index.js"]; without rebase, esm/index.js looks like ./index.js.
	expect(heavyIncluded(GLOB_ARRAY_HEAVY, require.resolveWeak("./node_modules/glob-array-sef/esm/heavy.js"))).toBe(false);
});

it("rebases relativePath when inheriting string sideEffects globs", () => {
	expect(heavyIncluded(GLOB_STRING_HEAVY, require.resolveWeak("./node_modules/glob-string-sef/esm/heavy.js"))).toBe(false);
});

it("does not inherit app sideEffects across a node_modules directory", () => {
	// Package root has no name/sideEffects so walk continues; must stop at node_modules.
	expect(heavyIncluded(STOP_AT_NM_HEAVY, require.resolveWeak("./node_modules/stop-at-node-modules/esm/heavy.js"))).toBe(true);
});

it("keeps walking past an unnamed package.json deeper inside the package", () => {
	// dist/package.json names no package, so the root still speaks for dist/esm.
	expect(heavyIncluded(UNNAMED_INNER_HEAVY, require.resolveWeak("./node_modules/unnamed-inner-sef/dist/esm/heavy.js"))).toBe(false);
});

it("stops at an ancestor package.json it cannot read", () => {
	// Unparsable: what it declares is unknown, so no outer flag may speak for it.
	expect(heavyIncluded(BROKEN_ANCESTOR_HEAVY, require.resolveWeak("./node_modules/broken-ancestor-sef/dist/esm/heavy.js"))).toBe(true);
});

it("keeps walking past an ancestor package.json that declares nothing", () => {
	// It parsed, and an array declares no sideEffects — like any unnamed manifest.
	expect(heavyIncluded(ARRAY_ANCESTOR_HEAVY, require.resolveWeak("./node_modules/array-ancestor-sef/dist/esm/heavy.js"))).toBe(false);
});

it("keeps walking past a directory that has no package.json", () => {
	expect(heavyIncluded(MISSING_MID_HEAVY, require.resolveWeak("./node_modules/missing-mid-sef/dist/esm/heavy.js"))).toBe(false);
});

it("stops at a named ancestor that declares no sideEffects", () => {
	// The package speaks for itself, and it said nothing.
	expect(heavyIncluded(NAMED_ANCESTOR_HEAVY, require.resolveWeak("./node_modules/named-ancestor-no-sef/dist/esm/heavy.js"))).toBe(true);
});
