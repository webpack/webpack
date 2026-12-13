import * as namespace from "./value";

/**
 * @returns {number} the value a destructuring reads from the namespace
 */
export function read() {
	const { value } = namespace;
	return value;
}
