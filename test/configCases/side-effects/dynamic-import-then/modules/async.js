import { calls } from "../state.js";

await 0;

export const value = "async receiver";

/**
 * @this {{ value: string }}
 * @param {(value: { value: string }) => void} resolve promise resolver
 * @returns {void}
 */
export function then(resolve) {
	calls.push(this.value);
	resolve({ value: `assimilated ${this.value}` });
}
