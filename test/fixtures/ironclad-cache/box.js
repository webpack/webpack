"use strict";

class Box {
	constructor() {
		this.count = 0;
	}

	/**
	 * @returns {number} how many it holds
	 */
	size() {
		return this.count;
	}
}

module.exports = Box;
