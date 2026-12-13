import { light as outsideLight } from "outside-context-sef";
import { light as climbLight } from "./climb-nested/esm";

/**
 * @param {string | number} id the heavy module's id
 * @returns {boolean} whether the heavy module is in the bundle
 */
function heavyIncluded(id) {
	return Object.prototype.hasOwnProperty.call(__webpack_modules__, id);
}

it("still runs the used exports", () => {
	expect(outsideLight).toBe("light");
	expect(climbLight).toBe("light");
});

it("inherits package-root sideEffects when node_modules lies outside context", () => {
	// context: src/; dependency is ../node_modules (entities-like layout).
	expect(heavyIncluded(require.resolveWeak("../node_modules/outside-context-sef/esm/heavy.js"))).toBe(false);
});

it("does not inherit app sideEffects past a local nested package.json", () => {
	// Case-root package.json has sideEffects: false but sits above context;
	// app-local stubs are not climbed (only node_modules stubs are).
	expect(heavyIncluded(require.resolveWeak("./climb-nested/esm/heavy.js"))).toBe(true);
});
