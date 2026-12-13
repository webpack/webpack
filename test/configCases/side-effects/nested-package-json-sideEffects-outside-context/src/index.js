import { light as outsideLight } from "outside-context-sef";
import { light as climbLight } from "./climb-nested/esm";

// a local function, so a minimizer can't fold the needle into one literal
const join = (separator, ...parts) => parts.join(separator);

const OUTSIDE_HEAVY = join("_", "HEAVY", "OUTSIDE", "CONTEXT", "SEF");
const CLIMB_HEAVY = join("_", "HEAVY", "CLIMB", "PAST", "CONTEXT");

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

it("still runs the used exports", () => {
	expect(outsideLight).toBe("light");
	expect(climbLight).toBe("light");
});

it("inherits package-root sideEffects when node_modules lies outside context", () => {
	// context: src/; dependency is ../node_modules (entities-like layout).
	expect(heavyIncluded(OUTSIDE_HEAVY, require.resolveWeak("../node_modules/outside-context-sef/esm/heavy.js"))).toBe(false);
});

it("does not inherit app sideEffects past a local nested package.json", () => {
	// Case-root package.json has sideEffects: false but sits above context;
	// app-local stubs are not climbed (only node_modules stubs are).
	expect(heavyIncluded(CLIMB_HEAVY, require.resolveWeak("./climb-nested/esm/heavy.js"))).toBe(true);
});
