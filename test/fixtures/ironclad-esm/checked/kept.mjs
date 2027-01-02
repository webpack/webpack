const cache = [{}, {}];

export class Kept {
	/**
	 * @param {number} value what it holds
	 */
	constructor(value) {
		this.value = { value };
	}
}

/**
 * @param {number[]} list some numbers
 * @returns {number} the last of them
 */
export function last(list) {
	return list[list.length - cache.length + 1];
}
