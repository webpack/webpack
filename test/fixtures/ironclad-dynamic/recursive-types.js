// A type with a parameter that is part of itself, which reading must not follow.

/**
 * @template T
 * @typedef {(T | { items: Nested<T>[] } & { more?: [Nested<T>] })} Nested
 */

/**
 * @param {Nested<number>} value a number, or a list of them
 * @returns {number} their sum
 */
const sum = (value) =>
	typeof value === "number"
		? value
		: value.items.reduce((total, item) => total + sum(item), 0);

exports.sums = () => sum({ items: [1, { items: [2, 3] }] });
