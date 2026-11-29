import { calls, evaluations } from "../state.js";

evaluations.push("then");

export const value = "receiver";
export const thenUsed = __webpack_exports_info__.then.used;

/**
 * @this {{ value: string }}
 * @param {(value: { value: string }) => void} resolve promise resolver
 * @returns {void}
 */
export function then(resolve) {
	calls.push(this.value);
	resolve({ value: `assimilated ${this.value}` });
}
