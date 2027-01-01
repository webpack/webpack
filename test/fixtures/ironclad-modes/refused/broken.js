"use strict";

/** @import { Borrowed } from "../../../../tooling/ironclad/markers" */

class Box {
	constructor() {
		/** @type {string} */
		this.text = "";
	}
}

/**
 * @param {Borrowed<Box>} box a box
 * @returns {void}
 */
const fill = (box) => {
	box.text = "full";
};

exports.run = () => {
	const box = new Box();
	fill(box);
	return { text: box.text };
};
