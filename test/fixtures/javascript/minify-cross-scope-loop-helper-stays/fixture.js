"use strict";

/**
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} result the print
 * @returns {void}
 */
module.exports.keepsHelper = (result) => {
	if (
		!result || Array.isArray(result) ||
		typeof result.code !== "string" ||
		!result.code.includes("function formatValue(")
	) {
		throw new Error("A loop in another function moved its helper");
	}
};
