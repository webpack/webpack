const DASH = 45;

/**
 * @param {string} text a text
 * @returns {number} how many dashes it has
 */
export default function dashes(text) {
	let count = 0;
	for (let i = 0; i < text.length; i++) {
		if (text.charCodeAt(i) === DASH) count++;
	}
	return count;
}

/**
 * @param {number} width a width
 * @param {number} height a height
 * @returns {number} the area, by adding
 */
export function area(width, height) {
	let result = 0;
	for (let i = 0; i < height; i++) result += width;
	return result;
}

/**
 * @param {string} text a text
 * @returns {string} it twice
 */
export const doubled = (text) => text.repeat(2);
