"use strict";

// Renderers answering with something other than text, which keeps the body.
module.exports = {
	/** @returns {null} no text */
	nothing: () => null,
	/** @returns {number} no text */
	number: () => 42,
	/** @returns {Record<string, string>} no text */
	object: () => ({})
};
