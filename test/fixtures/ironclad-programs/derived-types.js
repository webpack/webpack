"use strict";

// Options a host passes in, taken apart with defaults, and records derived
// from a typedef by `Omit`, `Partial` and `& { … }`, as the parsers' options are.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/**
 * @typedef {object} ReadOptions
 * @property {string=} mode how to read
 * @property {string=} label what to call it
 * @property {((text: string) => void)=} report where problems go
 */

/**
 * @typedef {object} Shape
 * @property {i32} width how wide
 * @property {i32} height how high
 * @property {string=} name what it is called
 * @property {(i32 | "all")=} limit how many, of no type the compiler reads yet
 */

/**
 * @param {string} text a text
 * @param {ReadOptions=} options how to read it
 * @returns {string} the text with the mode and label it was read with
 */
const readWith = (text, options = {}) => {
	const { mode = "plain", label } = options;
	return `${mode}:${label === undefined ? "-" : label}:${text}`;
};

/**
 * @param {string} text a text
 * @returns {string} it read with no options given
 */
function described(text) {
	return readWith(text);
}

/**
 * @param {Shape} shape a shape, of any form derived from it: one record family
 * @returns {i32} how wide it is
 * @borrow shape
 */
const widthOf = (shape) => shape.width;

/**
 * @param {i32} width how wide
 * @param {i32} depth how deep
 * @returns {string} a box's sizes, its height left out and its name optional
 */
function boxed(width, depth) {
	/** @type {Omit<Shape, "height"> & { depth: i32 }} */
	const box = { width, name: undefined, depth, limit: undefined };
	/** @type {Partial<Shape>} */
	const part = { width: depth, height: undefined, name: "part" };
	return `${widthOf(box)}/${widthOf(part)}:${box.width}x${box.depth}:${box.name === undefined ? "-" : box.name}:${
		part.height === undefined ? -1 : part.height
	}:${part.name}`;
}

module.exports = { boxed, described };
