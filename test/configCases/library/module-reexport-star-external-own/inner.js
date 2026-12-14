export * from "external";
export * from "./deep.js";
export * from "./shadowed.js";
export let own = 1;

export function increment() {
	own++;
}
